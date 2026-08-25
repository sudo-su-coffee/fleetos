import styled from 'styled-components';
import * as React from 'react';
const Wrapper = styled.div`
display: flex;
padding: 0.2rem 0;
`;
const ValueStyle = styled.button<{
    selected?: boolean;
    selectedBg: string;
    bg: string;
    fg: string;
    selectedFg: string;
}>`
padding: 0.5rem 0.8rem;
background: ${p => p.selected ? p.selectedBg : p.bg};
color: ${p => p.selected ? p.selectedFg : p.fg};
font-family: Inter;
border-radius: 0.2rem;
}

`;


export type Value = {
    value: string;
    label: string;
}
interface InsuranceClaimFilterProps {
    values: Value[];
    defaultValue?: string;
    onChange?: (value: Value) => void;
}
export function InsuranceClaimFilter({ values, onChange, defaultValue }: InsuranceClaimFilterProps) {
    const _default: Value = !defaultValue ? values[0] : (values.find(value => value.value === defaultValue) ?? values[0]);
    const [selected, setSelected] = React.useState<Value>(_default);

    const handleChange = React.useCallback(function (value: Value) {
        setSelected(prev => {
            if (prev.value === value.value) {
                return prev;
            }
            onChange?.(value);
            return value;
        })
    }, []);

    return <Wrapper>
        {values.map(value => <ValueStyle
            onClick={(e) => handleChange(value)}
            fg={"#000000"}
            bg={"#ffffff"}
            selectedFg={"#ffffff"}
            selectedBg={"#125eaf"}
            selected={value.value === selected.value}
        >{value.label}</ValueStyle>)}
    </Wrapper>

}