import React from 'react';
import { Modal } from '@themesberg/react-bootstrap';
import FileUploader from '../../../components/FileUploader/FileUploader';
import StyledButton from '../../../components/StyledButton/StyledButton';
import { RiCloseLine } from 'react-icons/ri';
import axios, { AxiosResponse } from 'axios';
import { trpc } from '../../../utils/trpc';
import toast from 'react-hot-toast';
import { saveAs } from 'file-saver';
import { Workbook } from 'exceljs';
import { Schema } from 'write-excel-file';
import { downloadFileFromURL } from '../../../utils/common.functions';
type Props = {
  show: boolean;
  onClose: Function;
  handleRefetch: Function;
};
/**
 * A modal component for bulk upload functionality.
 *
 * @param {object} props - The props object containing show and onClose properties.
 * @param {boolean} props.show - Indicates whether the modal should be displayed.
 * @param {Function} props.onClose - A callback function to handle modal closing event.
 * @param {Function} props.handleRefetch - A function to trigger insurance data refetching.
 * @returns {React.JSX.Element} A React functional component representing the BulkUploadModal.
 */
const BulkUploadModal = ({ show, onClose, handleRefetch }: Props): React.JSX.Element => {
  const [fileName, setFileName] = React.useState('');
  const [file, setFile] = React.useState<File | null>(null);

  const uploadDataMap: any = {
    chassis_no: 'chassis_no',
    insurance_provider: 'insurance_provider',
    city: 'city',
    insured_name: 'insured_name',
    policy_number: 'policy_number',
    insured_value: 'insured_value',
    premium: 'premium',
    coverage: 'coverage',
    hypothecation: 'hypothecation',
    od_start_date: 'od_start_date',
    od_end_date: 'od_end_date',
    tpc_start_date: 'tpc_start_date',
    tpc_end_date: 'tpc_end_date',
    renewal_scope: 'renewal_scope',
    Error_Message: 'Error_Message',
  };

  const schema: Schema<any> = [
    { column: 'chassis_no', value: (data: any) => data.chassis_no || '' },
    { column: 'insurance_provider', value: (data: any) => data.insurance_provider || '' },
    { column: 'city', value: (data: any) => data.city || '' },
    { column: 'insured_name', value: (data: any) => data.insured_name || '' },
    { column: 'policy_number', value: (data: any) => data.policy_number || '' },
    { column: 'insured_value', value: (data: any) => data.insured_value || '' },
    { column: 'premium', value: (data: any) => data.premium || '' },
    { column: 'coverage', value: (data: any) => data.coverage || '' },
    { column: 'hypothecation', value: (data: any) => data.hypothecation || '' },
    { column: 'od_start_date', value: (data: any) => data.od_start_date?.toString() || '' },
    { column: 'od_end_date', value: (data: any) => data.od_end_date?.toString() || '' },
    { column: 'tpc_start_date', value: (data: any) => data.tpc_start_date?.toString() || '' },
    { column: 'tpc_end_date', value: (data: any) => data.tpc_end_date?.toString() || '' },
    { column: 'renewal_scope', value: (data: any) => data.renewal_scope || '' },
    { column: 'Error_Message', value: (data) => data.Error_Message || '' },
  ];

  //@ts-ignore
  const downloadTemplate = trpc.vehicle.downloadTemplate.useMutation();

  const insuranceBulkUploadApi =
    //@ts-ignore
    trpc.insurance.bulkInsuranceRequest.useMutation();

  /**
   * - Handles the download of a template file.
   * - This function initiates the downloadTemplate mutation to retrieve the file
   * and then opens a new window to download it.
   *
   * @returns {void}
   */
  const handleTemplateDownload = (): void => {
    const URL = 'https://alt-public-images.s3.ap-south-1.amazonaws.com/Insurance_Bulk_Upload_template.csv';
    downloadFileFromURL(URL, 'Insurance_Bulk_Upload_template.csv');
  };

  /**
   * This fucntion sets the data for the file to be uploaded.
   *
   * @param {File[]} file - file array
   */
  const handleFileSelect = (file: File[]) => {
    setFileName(file[0]?.name);
    setFile(file[0]);
  };

  /**
   * - Initiates data upload by sending a file to the specified API endpoint.
   * - This function is called when the user clicks the "Upload" button.
   * - The File is first sent to the server as a FormData object in /service/insurance/parse-excel endpoint with the "file" key.
   * - The response form this api is used as payload for insuranceBulkUploadApi
   * - The `insuranceBulkUploadApi` mutation to send the file to the server.
   *
   * @return {Promise<void>} Promise that resolves once the upload is complete or rejects if there is an error.
   */
  const initiateDataUpload = async (): Promise<void> => {
    const formData = new FormData();
    formData.append('file', file as File);
    const BaseUrlV2 = import.meta.env.VITE_API_URL_V2;
    try {
      const response: AxiosResponse<any, any> = await axios.post(
        `${BaseUrlV2}/service/insurance/parse-excel`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      handleBulkUploadMutation(response);
    } catch (error: any) {
      // Handle error
      console.error('Error:', error);
      toast.error(error?.response?.data?.message || 'Something went wrong!');
    }
  };

  /**
   * Handles the mutation response from a bulk upload API call.
   * @param {AxiosResponse<any, any>} response The response object from the API call.
   * @returns {void}
   */
  const handleBulkUploadMutation = (response: AxiosResponse<any, any>): void => {
    insuranceBulkUploadApi.mutateAsync(response?.data?.data, {
      /**
       * Called when the mutation operation is settled, regardless of success or failure.
       * @param {any} data The response data.
       * @param {any} error The error object, if any.
       * @param {any} variables The variables used in the mutation.
       * @param {any} context The context object.
       * @returns {Promise<void>}
       */
      async onSettled(data: any, error: any, variables: any, context: any): Promise<void> {
        await settleBulkUpload(data, error);
      },
      /**
       * Called when the mutation operation is successful.
       * @param {any} data The response data.
       * @param {any} variables The variables used in the mutation.
       * @param {any} context The context object.
       * @returns {void}
       */
      onSuccess(data: any, variables: any, context: any): void {
        data?.errorData?.length === 0 && toast.success('Uploaded Successfully!');
        handleRefetch();
        handleClose();
      },
      /**
       * Called when the mutation operation encounters an error.
       * @param {any} error The error object.
       * @param {any} variables The variables used in the mutation.
       * @param {any} context The context object.
       * @returns {void}
       * @throws {Error} Throws the encountered error.
       */
      onError(error: any, variables: any, context: any): never {
        console.error('error', error);
        throw new Error(error);
      },
    });
  };

  /**
   * Asynchronously generates an Excel workbook to display bulk upload errors, if any.
   *-`settleBulkUpload` is an asynchronous function responsible for generating an Excel workbook to display bulk upload errors, if any.
   *- It takes two parameters: `data`, which represents the response data object, and `error`, which represents the error object, if any.
   *- Inside the function, it initializes a new Excel workbook using the `Workbook` class.
   *- If there are errors in the response data (`data.errorData.length !== 0`), it creates a worksheet in the workbook to display the errors.
   *- It sets up columns in the worksheet based on a predefined schema (`schema`) and applies different styles to cells based on specified conditions.
   *- If there are errors in the response data or a `zodError` in the error object, it generates an Excel file from the workbook and downloads it.
   *- The Excel file is generated using the `exceljs` library and downloaded using the `FileSaver.js` library (`saveAs` function).
   *- The function is documented with JSDoc comments specifying the parameters, return type, and asynchronous behavior.
   * @param {any} data The response data object.
   * @param {any} error The error object, if any.
   * @returns {Promise<void>}
   */
  const settleBulkUpload = async (data: any, error: any): Promise<void> => {
    const workbook = new Workbook();

    // If there are errors in the response data, create a worksheet to display the errors
    if (data?.errorData?.length !== 0) {
      const worksheet = workbook.addWorksheet('Data');

      // Set up columns in the worksheet based on schema
      worksheet.columns = schema.map((column: any) => ({
        header: column.column,
        key: uploadDataMap[column.column],
        width: 30,
      }));

      // Apply styles to cells based on specified conditions
      worksheet.columns.forEach((column: any) => {
        column.worksheet?.getColumn(column.key)?.eachCell({ includeEmpty: true }, (cell: any) => {
          if (
            [
              'chassis_no',
              'insurance_provider',
              'insured_name',
              'city',
              'policy_number',
              'hypothecation',
              'od_start_date',
              'od_end_date',
              'renewal_scope',
            ].includes(column.key)
          ) {
            // Apply red background for Required columns
            cell.style = {
              fill: {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFFF0000' }, // Red color
              },
            };
            cell.font = {
              color: { argb: 'FF000000' },
              bold: true, // Black color
            };
          } else {
            // Apply different background for other columns
            cell.style = {
              fill: {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFcadff4' },
              },
            };
            cell.font = {
              color: { argb: 'FF000000' },
              bold: true, // Black color
            };
          }
        });
      });

      //Setting data for each row

      data?.errorData.forEach((row: any) => {
        const rowData = {
          chassis_no: row.entry.chassis_no || '',
          insurance_provider: row.entry.insurance_provider || '',
          city: row.entry.city || '',
          insured_name: row.entry.insured_name || '',
          policy_number: row.entry.policy_number || '',
          insured_value: row.entry.insured_value || '',
          premium: row.entry.premium || '',
          coverage: row.entry.coverage || '',
          hypothecation: row.entry.hypothecation || '',
          od_start_date: row.entry.od_start_date || '',
          od_end_date: row.entry.od_end_date || '',
          tpc_start_date: row.entry.tpc_start_date || '',
          tpc_end_date: row.entry.tpc_end_date || '',
          renewal_scope: row.entry.renewal_scope || '',
          Error_Message: row.error,
        };

        worksheet.addRow(rowData).commit();
      });
    }

    // If there are errors in the response data or a zodError in the error object, generate Excel file and download it
    if (data.errorData.length !== 0) {
      const buffer = await workbook.xlsx.writeBuffer();
      const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const fileExtension = '.xlsx';

      // Create a Blob object containing the Excel file data
      const blob = new Blob([buffer], { type: fileType });

      // Trigger download of the Excel file with a specified name
      saveAs(blob, 'ErrorInsuranceList' + fileExtension);

      toast.error('Please Check Error Sheet!');
    }
    //@TODO: handle zod Error if -> error?.data?.zodError is present
  };

  /**
   * A function that handles closing, setting file to null, and resetting file name.
   */
  const handleClose = () => {
    onClose();
    setFile(null);
    setFileName('');
  };
  return (
    <div>
      <Modal as={Modal.Dialog} centered show={show} onHide={handleClose}>
        <Modal.Header className="px-4 pt-4 d-flex justify-content-between ">
          <Modal.Title className="h6 font-med-500-20-24 font-accent">Upload Excel File</Modal.Title>
          <RiCloseLine style={{ width: 24, height: 24, cursor: 'pointer' }} onClick={handleClose} />
        </Modal.Header>
        <Modal.Body className="d-flex flex-column gap-3">
          <FileUploader
            title="Drop here to upload"
            value={fileName}
            fileType=".csv"
            iconStyle={{
              width: 35,
              height: 35,
              color: '#828282',
              opacity: 0.3,
              marginTop: '15px',
            }}
            onFileSelect={handleFileSelect}
          />
          <div className="required-fields-text">
            <span className="bold">*Required fields:</span> "Chassis No", "Insurance Provider" "Insured
            Name","City" "Policy Number", "OD Start Date", "OD End Date"
          </div>
          <div className="d-flex gap-3">
            <StyledButton
              className="w-100 font-med-500-14-17"
              btnWrapperClass="w-100"
              title={'Download Template'}
              loading={downloadTemplate.isLoading}
              onClick={() => handleTemplateDownload()}
            />
            <StyledButton
              className="w-100 font-med-500-14-17"
              btnWrapperClass="w-100"
              title={'Upload'}
              loading={insuranceBulkUploadApi.isLoading}
              onClick={() => initiateDataUpload()}
              disabled={!file}
            />
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default BulkUploadModal;
