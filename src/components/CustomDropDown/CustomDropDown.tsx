import Select, {
  components,
  ControlProps,
  CSSObjectWithLabel,
  GroupBase,
  Props,
  StylesConfig,
  // OptionBase, // <-- add this
} from 'react-select';
import CreatableSelect from 'react-select/creatable';
import './CustomDropDown.scss';
import AddIcon from './AddIcon';

// Define OptionType for dropdown options
interface OptionType {
  value: string | number;
  label: string | number;
  isDisabled?: boolean;
}

interface CustomSelectProps<
  T extends OptionType,
  IsMulti extends boolean,
  GroupType extends GroupBase<T>
> extends Props<T, IsMulti, GroupType> {
  width?: number;
  title?: string;
  type?: 'creatable' | 'select';
  titleClass?: string;
  singleValueStyle?: CSSObjectWithLabel;
  valueContainerStyle?: CSSObjectWithLabel;
  indicatorsContainerStyle?: CSSObjectWithLabel;
  menulist?: CSSObjectWithLabel;
  containerStyle?: CSSObjectWithLabel;
  leftUnit?: string;
  rightUnit?: string;
  controlStyle?: CSSObjectWithLabel;
  inputWidth?: string;
  inputHeight?: string;
  clearIndicator?: boolean;
  fitContent?: boolean;
  required?: boolean; // Required indicator
  getOptionLabel?: (option: T) => string; // Custom label extractor
  getOptionValue?: (option: T) => string | number; // Custom value extractor

  isAddNew?: boolean; // Flag to enable "Add New" option
  onAddNew?: () => void; // Callback for "Add New" action
  isFetching?: boolean;
  addNewText?: string;
}

const CustomDropDown = <
  T extends OptionType,
  IsMulti extends boolean = false,
  GroupType extends GroupBase<T> = GroupBase<T>
>({
  width,
  singleValueStyle = {},
  valueContainerStyle = {},
  indicatorsContainerStyle = {},
  menulist = {},
  containerStyle = {},
  controlStyle = {},
  type = 'select',
  inputWidth = 'auto',
  inputHeight = 'auto',
  clearIndicator,
  getOptionLabel, // Optional custom label function
  getOptionValue, // Optional custom value function
  title,
  titleClass,
  required,
  isAddNew = false,
  onAddNew,
  addNewText = 'Add New',
  isFetching = false,
  ...props
}: CustomSelectProps<T, IsMulti, GroupType>) => {
  let styling: StylesConfig<T, IsMulti, GroupType> = {
    container: (provided) => ({
      ...provided,
      width: (width ?? props?.fitContent) ? 'fit-content' : 'auto',
      zIndex: '1',
      ...containerStyle,
    }),
    option: (provided, state) => ({
      ...provided,
      padding: '7px 12px',
      backgroundColor: state.isSelected ? '#125eaf' : state.isFocused ? '#F4F4F4' : 'transparent',
      color: state.isSelected ? '#FFFFFF' : '#555459',
      '&:hover': {
        backgroundColor: state.isSelected ? '#125EAF' : '#F4F4F4',
      },
      fontWeight: (state.data as OptionType).value === 'add-new' ? 600 : 400, // Highlight "Add New"
      cursor: 'pointer',
    }),
    valueContainer: (provided, state) => ({
      ...provided,
      padding: '0',
      fontFamily: 'Inter',
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: '1.0625rem',
      color: '#125EAF',
      backgroundColor: 'transparent',
      borderTopLeftRadius: '0.5rem',
      borderBottomLeftRadius: '0.5rem',
      ...valueContainerStyle,
    }),
    singleValue: (provided, state) => ({
      ...provided,
      margin: 0,
      padding: '8px 12px',
      ...singleValueStyle,
    }),
    menuList: (provided, state) => ({
      ...provided,
      padding: 0,
      cursor: 'pointer',
      ...menulist,
    }),
    menu: (provided, state) => ({
      ...provided,
      cursor: 'pointer',
      marginTop: 0,
    }),
    menuPortal: (base) => ({ ...base, zIndex: 3 }),
    indicatorSeparator: (provided, state) => ({
      ...provided,
      display: 'none',
    }),
    control: (provided, state) => ({
      ...provided,
      minWidth: 'auto',
      minHeight: 'auto',
      border: '1px solid #E9E9E9',
      boxShadow: 'none',
      cursor: 'pointer',
      '&:hover, &:focus': {
        // borderColor: "transparent",
      },
      ...controlStyle,
    }),
    input: (provided, state) => ({
      ...provided,
      width: inputWidth,
      height: inputHeight,
      padding: '10px 10px',
      margin: 0,
    }),
    placeholder: (provided, state) => ({
      ...provided,
      padding: '8px 10px',
      margin: '0',
    }),
    indicatorsContainer: (provided, state) => ({
      ...provided,
      backgroundColor: 'transparent',
      borderTopRightRadius: '0.5rem',
      borderBottomRightRadius: '0.5rem',
      ...indicatorsContainerStyle,
    }),
    clearIndicator: (provided, state) => ({
      display: 'none',
    }),
  };

  const SelectComponent = type === 'creatable' ? CreatableSelect : Select;

  // Ensure "Add New" is at the top of the options list
  const optionsWithAddNew = isAddNew
    ? [
        { label: addNewText, value: 'add-new' } as unknown as T, // Ensure "Add New" is always first
        ...(props.options || []),
      ]
    : props.options;

  const handleChange = (selected: any, action?: any) => {
    if (isAddNew && selected?.value === 'add-new') {
      onAddNew?.(); // Trigger action for "Add New"
    } else {
      props.onChange?.(selected, { action: 'select-option', option: selected });
    }
  };

  return (
    <div>
      {title && (
        <p className={`dropdownLabel ${titleClass || ''}`}>
          {title}
          {required && <span style={{ color: 'red' }}> *</span>}
        </p>
      )}
      <SelectComponent
        components={{
          Control: ControlComponent,
          Option: (props) => {
            // Custom rendering for "Add New"
            if (props.data.value === 'add-new') {
              return (
                <div
                  style={{
                    padding: '10px 15px',
                    backgroundColor: '#F0F8FF',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent default dropdown behavior
                    props.selectOption(props.data); // Close dropdown and trigger change
                  }}
                >
                    <AddIcon title={addNewText} />
                </div>
              );
            }
            return <components.Option {...props} />;
          },
        }}
        menuPortalTarget={document.body}
        styles={styling}
        getOptionLabel={getOptionLabel || ((option: any) => option.label)}
        getOptionValue={getOptionValue || ((option: any) => option.value)}
        menuPosition="fixed"
        menuPlacement="auto"
        isLoading={isFetching}
        isDisabled={isFetching}
        {...props}
        options={optionsWithAddNew} // Pass options with "Add New"
        onChange={handleChange} // Custom change handler
      />
    </div>
  );
};

export default CustomDropDown;

const ControlComponent = <
  OptionType,
  IsMulti extends boolean = false,
  GroupType extends GroupBase<OptionType> = GroupBase<OptionType>,
>(
  props: ControlProps<OptionType, IsMulti, GroupType>,
) => (
  <div className="customDropDown">
    <components.Control {...props} />
  </div>
);
