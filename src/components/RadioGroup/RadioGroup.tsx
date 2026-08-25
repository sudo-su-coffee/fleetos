import './RadioGroup.scss';
import Radio, { RadioProps } from '@mui/material/Radio';

import { MdOutlineRadioButtonChecked, MdOutlineRadioButtonUnchecked } from 'react-icons/md';
type RadioItem = {
  title: string;
  value: string;
  disabled?: boolean;
};
type Props = {
  items: RadioItem[];
  selectedItem?: string;
  fillColor?: string;
  title?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  handleChange: (value: string) => void;
};

const CustomRadioGroup = ({
  selectedItem,
  className,
  handleChange,
  items,
  title = '',
  fillColor = '#125EAF',
  orientation = 'horizontal',
}: Props) => {
  return (
    <div
      className={`${
        orientation === 'vertical' ? 'flex-center column radioGroup' : 'flex-center radioGroup'
      } ${className ?? ''}`}
    >
      {title ? <p className="radioGrpTitle">{title}</p> : null}
      {items.map((eachItem) => (
        <div
          className="flex-center radioGroupItem"
          onClick={() => !eachItem.disabled && handleChange(eachItem.value)}
        >
          <BpRadio
            checked={eachItem.value === selectedItem}
            fillColor={fillColor}
            disabled={eachItem.disabled}
          />
          <p className="radioTitle">{eachItem.title}</p>
        </div>
      ))}
    </div>
  );
};

export default CustomRadioGroup;

// Inspired by blueprintjs
function BpRadio(props: RadioProps & { fillColor: string }) {
  return (
    <Radio
      sx={{
        '&:hover': {
          bgcolor: 'transparent',
        },
      }}
      disableRipple
      color="default"
      checkedIcon={
        <MdOutlineRadioButtonChecked
          style={{
            width: 16,
            height: 16,
            color: props.disabled ? '#E1E1E1' : props.fillColor,
          }}
        />
      }
      icon={
        <MdOutlineRadioButtonUnchecked
          style={{
            width: 16,
            height: 16,
            color: props.disabled ? '#E1E1E1' : props.fillColor,
          }}
        />
      }
      {...props}
    />
  );
}
