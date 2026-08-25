import {
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Modal,
  Paper,
  Typography,
} from '@mui/material';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import React, { useState } from 'react';
import readXlsxFile from 'read-excel-file';
import { nestService } from '../../../utils/api/axios';

interface UploadExcelForBulkChallanProps {
  open: boolean;
  onClose: () => void;
  onUploadSuccess?: (registrationNumbers: string[]) => void;
}

const UploadExcelForBulkChallan: React.FC<UploadExcelForBulkChallanProps> = ({
  open,
  onClose,
  onUploadSuccess,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [registrationNumbers, setRegistrationNumbers] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingChallan, setIsFetchingChallan] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState(false);
  const [challanData, setChallanData] = useState<any[]>([]);
  const [showConfirmClose, setShowConfirmClose] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (fileExtension !== 'xlsx' && fileExtension !== 'xls') {
        setError('Please select a valid Excel file (.xlsx or .xls)');
        return;
      }

      setSelectedFile(file);
      setError('');
      setSuccess(false);
      setRegistrationNumbers([]);
      setChallanData([]);
      setHasDownloaded(false);
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const data = await readXlsxFile(selectedFile);
      const extractedNumbers = extractRegistrationNumbers(data);

      if (extractedNumbers.length === 0) {
        setError(
          'No registration numbers found in the Excel file. Please ensure the file contains a "registration_no" column.',
        );
        return;
      }

      setRegistrationNumbers(extractedNumbers);
      setSuccess(true);

      // Call the success callback if provided
      if (onUploadSuccess) {
        onUploadSuccess(extractedNumbers);
      }
    } catch (err) {
      setError('Error processing the Excel file. Please try again.');
      console.error('Error processing Excel file:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFetchChallan = async () => {
    if (registrationNumbers.length === 0) {
      setError('No registration numbers to fetch challan for');
      return;
    }

    setIsFetchingChallan(true);
    setError('');

    try {
      const result = await nestService.post('/vehicle/challan/by-registration-numbers', {
        registrationNumbers,
      });
      // const result = await axios.post('/vehicle/challan', {
      //   baseURL: 'https',
      //   withCredentials: true,
      //   headers: {
      //     Authorization:
      //       import.meta.env.VITE_ENVIRONMENT === 'local'
      //         ? `Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
      //         : undefined,
      //     'Content-Type': 'application/json',
      //     Accept: 'application/json',
      //   },
      // });
      console.log(result);
      if (result?.data?.data) {
        setChallanData(result.data.data);
        setHasDownloaded(false);
      } else {
        setError('No challan data found for the provided registration numbers');
      }
    } catch (err) {
      setError('Error fetching challan data. Please try again.');
      console.error('Error fetching challan data:', err);
    } finally {
      setIsFetchingChallan(false);
    }
  };

  const handleDownloadChallanReport = async () => {
    if (challanData.length === 0) {
      setError('No challan data to download');
      return;
    }

    try {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Bulk Challan Report');

      // Define columns for the new data structure
      const columns = [
        { header: 'Vehicle ID', key: 'vehicleId' },
        { header: 'Registration No', key: 'regNo' },
        // { header: 'Challan ID', key: 'challanId' },
        { header: 'Challan Number', key: 'challanNumber' },
        { header: 'Offense Details', key: 'offenseDetails' },
        { header: 'Challan Place', key: 'challanPlace' },
        { header: 'Challan Date', key: 'challanDate' },
        { header: 'State', key: 'state' },
        { header: 'RTO', key: 'rto' },
        { header: 'Accused Name', key: 'accusedName' },
        { header: 'Amount', key: 'amount' },
        { header: 'Challan Status', key: 'challanStatus' },
        { header: 'Court Challan', key: 'courtChallan' },
        { header: 'Source', key: 'source' },
        { header: 'Error', key: 'error' },
      ];

      worksheet.columns = columns;

      // Add data rows
      challanData.forEach((vehicleData) => {
        const vehicleId = vehicleData.vehicleId || '--';
        const regNo = vehicleData.regNo || '--';
        const error = vehicleData.error || '';

        if (error) {
          // Vehicle has an error - add a single row with error
          worksheet.addRow({
            vehicleId,
            regNo,
            // challanId: '--',
            challanNumber: '--',
            offenseDetails: '--',
            challanPlace: '--',
            challanDate: '--',
            state: '--',
            rto: '--',
            accusedName: '--',
            amount: '--',
            challanStatus: '--',
            courtChallan: '--',
            source: '--',
            error: error,
          });
        } else if (vehicleData.challans && vehicleData.challans.length > 0) {
          // Vehicle has challans - add a row for each challan
          vehicleData.challans.forEach((challan: any) => {
            // Handle multiple offenses in a single challan
            const offenseDetails =
              challan.offense_details
                ?.map((offense: any) => `${offense.offence_name} (${offense.motor_vehicle_act})`)
                .join(', ') || '--';

            worksheet.addRow({
              vehicleId,
              regNo,
              // challanId: challan.id || '--',
              challanNumber: challan.challan_number || '--',
              offenseDetails,
              challanPlace: challan.challan_place || '--',
              challanDate: challan.challan_date ? new Date(challan.challan_date).toLocaleDateString() : '--',
              state: challan.state || '--',
              rto: challan.rto || '--',
              accusedName: challan.accused_name || '--',
              amount: challan.amount || '--',
              challanStatus: challan.challan_status || '--',
              courtChallan: challan.court_challan ? 'Yes' : 'No',
              source: challan.source || '--',
              error: '',
            });
          });
        } else {
          // Vehicle has no challans - add a single row
          worksheet.addRow({
            vehicleId,
            regNo,
            // challanId: '--',
            challanNumber: '--',
            offenseDetails: '--',
            challanPlace: '--',
            challanDate: '--',
            state: '--',
            rto: '--',
            accusedName: '--',
            amount: '--',
            challanStatus: '--',
            courtChallan: '--',
            source: '--',
            error: 'No challans found',
          });
        }
      });

      // Set column widths for better readability
      worksheet.getColumn('vehicleId').width = 20;
      worksheet.getColumn('regNo').width = 15;
      worksheet.getColumn('challanNumber').width = 25;
      worksheet.getColumn('offenseDetails').width = 50;
      // worksheet.getColumn('motorVehicleAct').width = 30;
      worksheet.getColumn('challanPlace').width = 20;
      worksheet.getColumn('challanDate').width = 15;
      worksheet.getColumn('rto').width = 15;
      worksheet.getColumn('accusedName').width = 25;
      worksheet.getColumn('error').width = 40;

      // Generate Excel File
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      saveAs(blob, `Bulk_Challan_Report_${new Date().toISOString().split('T')[0]}.xlsx`);

      setHasDownloaded(true);
    } catch (error) {
      setError('Error generating challan report. Please try again.');
      console.error('Error generating challan report:', error);
    }
  };

  const extractRegistrationNumbers = (data: unknown[][]): string[] => {
    const numbers: string[] = [];

    if (data.length === 0) return numbers;

    // Find the column index for registration_no
    const headers = data[0] as string[];
    let registrationColumnIndex = -1;

    // Check for various possible column names
    for (let i = 0; i < headers.length; i++) {
      const header = headers[i]?.toString().toLowerCase().trim();
      if (
        header === 'registration_no' ||
        header === 'registrationno' ||
        header === 'registration no' ||
        header === 'registration number' ||
        header === 'reg_no' ||
        header === 'regno'
      ) {
        registrationColumnIndex = i;
        break;
      }
    }

    if (registrationColumnIndex === -1) {
      return numbers;
    }

    // Extract registration numbers from the column
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const registrationNo = row[registrationColumnIndex];

      if (registrationNo && typeof registrationNo === 'string' && registrationNo.trim()) {
        numbers.push(registrationNo.trim());
      }
    }

    return numbers;
  };

  const handleClose = () => {
    if (challanData.length > 0 && !hasDownloaded) {
      setShowConfirmClose(true);
    } else {
      resetAndClose();
    }
  };

  const resetAndClose = () => {
    setSelectedFile(null);
    setRegistrationNumbers([]);
    setChallanData([]);
    setError('');
    setSuccess(false);
    setIsLoading(false);
    setIsFetchingChallan(false);
    setShowConfirmClose(false);
    setHasDownloaded(false);
    onClose();
  };

  const handleReset = () => {
    setSelectedFile(null);
    setRegistrationNumbers([]);
    setChallanData([]);
    setError('');
    setSuccess(false);
    setHasDownloaded(false);
  };

  const downloadTemplate = async () => {
    try {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Bulk Vehicle Challan');

      // Add header row
      worksheet.addRow(['registration_no']);

      // Set column width
      worksheet.getColumn(1).width = 20;

      // Generate Excel File
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      saveAs(blob, 'Bulk_Vehicle_Challan.xlsx');
    } catch (error) {
      console.error('Error generating template:', error);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="upload-excel-modal-title"
      aria-describedby="upload-excel-modal-description"
    >
      <>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: '90%', sm: 600 },
            maxHeight: '90vh',
            overflow: 'auto',
          }}
        >
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" component="h2" id="upload-excel-modal-title">
                Upload Excel File for Bulk Challan
              </Typography>
              <IconButton onClick={handleClose} size="small">
                <CloseIcon />
              </IconButton>
            </Box>

            {/* Instructions */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Please upload an Excel file (.xlsx or .xls) containing a column named "registration_no" with
                vehicle registration numbers.
              </Typography>
              <Button
                variant="contained"
                disableElevation
                size="small"
                startIcon={<DownloadIcon />}
                onClick={downloadTemplate}
                sx={{
                  textTransform: 'none',
                  minWidth: 'auto',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                Download Excel Template
              </Button>
            </Box>

            {/* File Upload Section */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <input
                accept=".xlsx,.xls"
                style={{ display: 'none' }}
                id="excel-file-input"
                type="file"
                onChange={handleFileSelect}
              />
              <label htmlFor="excel-file-input">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<UploadIcon />}
                  sx={{ width: '100%', py: 2 }}
                >
                  {selectedFile ? selectedFile.name : 'Choose Excel File'}
                </Button>
              </label>

              {selectedFile && (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    onClick={handleFileUpload}
                    disabled={isLoading}
                    startIcon={isLoading ? <CircularProgress size={20} /> : <UploadIcon />}
                    sx={{ flex: 1 }}
                  >
                    {isLoading ? 'Processing...' : 'Upload & Extract'}
                  </Button>
                  <Button variant="outlined" onClick={handleReset} disabled={isLoading}>
                    Reset
                  </Button>
                </Box>
              )}
            </Box>

            {/* Error Display */}
            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}

            {/* Success Display */}
            {success && (
              <Alert severity="success" sx={{ mt: 2 }}>
                Successfully extracted {registrationNumbers.length} registration number(s) from the Excel
                file.
              </Alert>
            )}

            {/* Registration Numbers Display */}
            {registrationNumbers.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircleIcon color="success" fontSize="small" />
                  Extracted Registration Numbers ({registrationNumbers.length})
                </Typography>

                <Paper
                  variant="outlined"
                  sx={{
                    maxHeight: 200,
                    overflow: 'auto',
                    p: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                      width: '100%',
                    }}
                  >
                    {registrationNumbers.map((number, index) => (
                      <Chip
                        key={index}
                        label={number}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: '0.75rem',
                          flexShrink: 0,
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              </Box>
            )}

            {/* Challan Data Display */}
            {challanData.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircleIcon color="success" fontSize="small" />
                  Challan Data Found
                </Typography>

                <Paper
                  variant="outlined"
                  sx={{
                    maxHeight: 150,
                    overflow: 'auto',
                    p: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Vehicles Processed:</strong> {challanData.length}
                    </Typography>

                    {(() => {
                      const vehiclesWithChallans = challanData.filter(
                        (vehicle: any) => vehicle.challans && vehicle.challans.length > 0,
                      );
                      const vehiclesWithErrors = challanData.filter((vehicle: any) => vehicle.error);
                      const totalChallans = vehiclesWithChallans.reduce(
                        (total: number, vehicle: any) => total + (vehicle.challans?.length || 0),
                        0,
                      );

                      return (
                        <>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Vehicles with Challans:</strong> {vehiclesWithChallans.length}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Total Challans Found:</strong> {totalChallans}
                          </Typography>
                          {vehiclesWithErrors.length > 0 && (
                            <Typography variant="body2" color="error">
                              <strong>Vehicles with Errors:</strong> {vehiclesWithErrors.length}
                            </Typography>
                          )}
                        </>
                      );
                    })()}

                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Click "Download Challan Report" to get the complete report with all details.
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            )}

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mt: 2, justifyContent: 'flex-end' }}>
              <Button onClick={handleClose} variant="contained" color="error" disableElevation>
                Cancel
              </Button>

              {success && !isFetchingChallan && challanData.length === 0 && (
                <Button variant="contained" onClick={handleFetchChallan} color="primary" disableElevation>
                  Fetch Challan Data
                </Button>
              )}

              {isFetchingChallan && (
                <Button
                  variant="contained"
                  disabled
                  startIcon={<CircularProgress size={20} />}
                  color="primary"
                  disableElevation
                >
                  Fetching Challan...
                </Button>
              )}

              {challanData.length > 0 && (
                <Button
                  variant="contained"
                  onClick={handleDownloadChallanReport}
                  color="success"
                  startIcon={<DownloadIcon />}
                  disableElevation
                >
                  Download Challan Report
                </Button>
              )}
            </Box>
          </Paper>
        </Box>

        {/* Confirmation Dialog */}
        <Dialog
          open={showConfirmClose}
          onClose={() => setShowConfirmClose(false)}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">{'Confirm Close'}</DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              You have fetched challan data but have not downloaded the challan report. Are you sure you want
              to close this window?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowConfirmClose(false)} color="primary">
              Cancel
            </Button>
            <Button onClick={resetAndClose} color="primary" autoFocus>
              Confirm
            </Button>
          </DialogActions>
        </Dialog>
      </>
    </Modal>
  );
};

export default UploadExcelForBulkChallan;
