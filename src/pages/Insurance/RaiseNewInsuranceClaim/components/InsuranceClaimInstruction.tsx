import * as Accordion from "@radix-ui/react-accordion";
import styled from 'styled-components';
import { BsChevronDown } from 'react-icons/bs';

const AccordionItem = styled(Accordion.Item)`
width: 100%;
padding: 0.2rem 1rem;
font-family: inherit;
`;
const AccordionHeader = styled(Accordion.Header)`
width: 100%;
`;

const AccordionContent = styled(Accordion.Content)`
max-height: 400px;
overflow: hidden;
&[data-state='open'] {
    animation: slideDown 300ms cubic-bezier(0.87, 0, 0.13, 1);
}
&[data-state='closed'] {
    animation: slideUp 300ms cubic-bezier(0.87, 0, 0.13, 1);
}
`;
const AccordionTrigger = styled(Accordion.Trigger)`
flex: 1;
background: transparent;
border: none;
display: flex;
justify-content: space-between;
align-items: center;
width: 100%;
& > .icon {
    transition: transform 300ms cubic-bezier(0.87, 0, 0.13, 1);
}
&[data-state="closed"] > .icon {
    transform: rotate(0deg);
}
&[data-state="open"] > .icon {
    transform: rotate(180deg);
}
`;

const HeaderContent = styled.span`
font-size: 1rem
`;

export interface InsuranceClaimInstruction {
    step: number;
    title: string;
    description: string;
}
export function InsuranceClaimInstructionItem({ item }: { item: InsuranceClaimInstruction }) {
    return <AccordionItem value={item.step + ""}>
        <AccordionHeader>
            <AccordionTrigger>
                <HeaderContent>
                    {item.title}
                </HeaderContent>
                <BsChevronDown className={"icon"} size={15} />
            </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
            {item.description}
        </AccordionContent>
    </AccordionItem>

}