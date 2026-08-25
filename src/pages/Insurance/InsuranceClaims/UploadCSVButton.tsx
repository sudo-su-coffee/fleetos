import useFileUpload from "react-use-file-upload";
import { useEffect, useRef, useState } from "react";
import StyledButton from "../../../components/StyledButton/StyledButton";
import { trpc } from "../../../utils/trpc";
import * as Papa from 'papaparse';
import { useDispatch } from "react-redux";
import { canShowCsvUploadModal } from "../../../utils/redux/InsuranceClaims/insuranceClaimsReducer";

const UploadButton = StyledButton;

export function UploadCSVButton() {
    const {
        files,
        setFiles,
    } = useFileUpload();
    const [csvText, setCsvText] = useState("");
    const reader = new FileReader();
    const inputRef: any = useRef();
    const mutateDataByIp = trpc.insurance.updateClaimsFromCSV.useMutation();
    const utils = trpc.useContext();
    const dispatch = useDispatch()

    useEffect(() => {
        const [file] = files;

        reader.addEventListener('load', () => {
            setCsvText(reader.result as string);
        });

        if (file)
            reader.readAsText(file);

    }, [files])

    useEffect(() => {
        if (csvText) {
            const jsonData: any = Papa.parse(csvText, {
                header: true, transform: (value: string, header: string) => {
                    if (header === "settled_amount") return +value;
                    return value;
                }
            });
            const filteredData = jsonData.data.filter((item: any) => item.ins_claim_id !== "")
            mutateDataByIp.mutateAsync(filteredData).then(() => {
                dispatch(canShowCsvUploadModal(false));
                utils.insurance.getAllInsuranceClaims.invalidate();
            }).catch(err => {
                setCsvText("");
            })
        }
    }, [csvText])


    return <div>
        <UploadButton btnStyle={{ padding: '1rem', borderRadius: '0.4rem' }} loading={mutateDataByIp.isLoading} onClick={() => inputRef?.current?.click?.()} title={"Update From CSV"} />
        <input
            ref={inputRef}
            type="file"
            style={{ display: 'none' }}
            onChange={(e) => {
                setFiles(e as any);
                inputRef.current.value = null;
            }}
        />
    </div>
}
