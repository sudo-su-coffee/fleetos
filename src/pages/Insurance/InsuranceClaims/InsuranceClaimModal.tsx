import { Modal } from '@themesberg/react-bootstrap';
import { RiCloseLine } from 'react-icons/ri';
import { CSVLink } from 'react-csv';
import styled from 'styled-components';
import { UploadCSVButton } from './UploadCSVButton';


const ButtonContainer = styled.div`
display: flex;
gap: 1rem;
`;

const DownloadTemplateButton = styled(CSVLink)`
padding: .8rem;
background: rgba(0,0,0,0);
border-radius: .4rem;
border: 1px solid #125eaf;
display: block;
&:hover {
    background: #125eaf;
    color: white;
}
`;


const templateData = [
    { "ins_claim_id": "IC00000118", "status": "Claimed", "settled_amount": 1000 },
    { "ins_claim_id": "IC00000119", "status": "Rejected", "settled_amount": 0 },
    { "ins_claim_id": "IC00000117", "status": "Claimed", "settled_amount": 1000 }
];

interface InsuranceClaimModalProps {
    show?: boolean;
    onHide?: () => void;
}
export function InsuranceClaimModal({ show, onHide }: InsuranceClaimModalProps) {
    return <Modal
        size="lg"
        as={Modal.Dialog}
        centered
        show={show}
        onHide={onHide}
    >
        <Modal.Header
            className="px-4 pt-4"
            style={{ margin: "0rem 0rem 0rem 1.3rem" }}
        >
            <Modal.Title className="h6 font-med-500-20-24 font-accent">
                Update Insurance Claim Status
            </Modal.Title>
            <RiCloseLine
                style={{ width: 24, height: 24, cursor: "pointer" }}
                onClick={onHide}
            />
        </Modal.Header>
        <Modal.Body className="px-4">
            <p>
                Please upload csv file according to the csv template here
            </p>
            <ButtonContainer>
                <DownloadTemplateButton data={templateData} filename={`template-${Date.now()}.csv`}>Download CSV Template</DownloadTemplateButton>
                <UploadCSVButton />
            </ButtonContainer>
        </Modal.Body>
    </Modal>

}