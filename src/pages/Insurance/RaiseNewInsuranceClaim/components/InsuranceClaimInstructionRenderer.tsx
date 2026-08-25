import { Root } from '@radix-ui/react-accordion';
import styled from 'styled-components';
import { InsuranceClaimInstruction, InsuranceClaimInstructionItem } from './InsuranceClaimInstruction';

const AccordionRoot = styled(Root)`
display: flex;
width: 100%;
flex-direction: column;
margin-top: 1rem;
`;

const DataNotFoundContent = styled.span`
font-size: 1.2rem;
font-family: inherit;
color: #ddd;
text-align: center;
padding: .7rem;
`;


interface InsuranceClaimInstructionRendererProps {
    items: InsuranceClaimInstruction[];
}
export function InsuranceClaimInstructionRenderer({ items }: InsuranceClaimInstructionRendererProps) {
    if (!items.length || items == undefined) {
        return <DataNotFoundContent>Data not found.</DataNotFoundContent>
    }
    return <AccordionRoot type="multiple">
        <>
            {items.map((item, index) => {
                return <InsuranceClaimInstructionItem key={item.step} item={{ ...item, title: `${index + 1}. ${item.title}` }} />
            })}
        </>
    </AccordionRoot>
}