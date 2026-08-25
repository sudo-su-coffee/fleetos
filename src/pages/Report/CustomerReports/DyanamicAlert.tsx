import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const animatedComponents = makeAnimated();

interface FilterValue {
  value: string | number;
  label: string;
}

interface SelectedFilters {
  label: string;
  value: FilterValue[];
}

interface SelectedValue {
  [key: string]: FilterValue[];
}

function updateSelectedValue(
  selectedFilters: SelectedFilters[],
  selectedValue: SelectedValue,
): SelectedValue {
  // Loop through the selectedFilters
  selectedFilters.forEach((filter) => {
    const filterLabel = filter.label;
    const filterValue = filter.value;

    // If the filter is not present in selectedValue, remove it from selectedValue
    if (!filterValue || filterValue.length === 0) {
      delete selectedValue[filterLabel];
    } else {
      // Update selectedValue for this filter label
      selectedValue[filterLabel] = filterValue;
    }
  });

  // Loop through selectedValue to remove filters that are not present in selectedFilters
  Object.keys(selectedValue).forEach((key) => {
    const filterInSelected = selectedFilters.some((filter) => filter.label === key);
    if (!filterInSelected) {
      delete selectedValue[key];
    }
  });

  return selectedValue;
}

// Define the type for the table row data
interface DropdownOption {
  label: string; // Displayed in the dropdown
  value: string; // Used for the query
  multivalue?: string; // Optional property for multi-select purposes
}

interface DropdownData {
  label: string; // Label for each dropdown
  options: DropdownOption[]; // Array of options with label and value
  multiselect?: boolean; // Flag to indicate if multi-select is enabled
}

interface DynamicDialogBoxProps {
  open: boolean; // Controls the visibility of the modal
  title: string; // Title of the modal
  data: DropdownData[]; // Array of dropdown data
  selectedFilters: any[];
  onSelect: (selectedValues: Record<string, any>) => void; // Callback with selected values
  onClose: () => void; // Callback to handle closing the modal
}

const DynamicDialogBox: React.FC<DynamicDialogBoxProps> = ({
  open,
  title,
  data,
  selectedFilters,
  onSelect,
  onClose,
}) => {
  const [selectedValues, setSelectedValues] = useState<Record<string, any>>({});
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleSelect = (
    dropdownLabel: string,
    values: string | string[],
    labels: string | string[],
    multiselect?: boolean,
  ) => {
    let updatedValues = { ...selectedValues };

    if (multiselect && Array.isArray(values)) {
      updatedValues[dropdownLabel] = values.map((value, index) => ({
        value,
        label: Array.isArray(labels) ? labels[index] : labels,
      }));
    } else {
      updatedValues[dropdownLabel] = {
        value: Array.isArray(values) ? values[0] : values,
        label: Array.isArray(labels) ? labels[0] : labels,
      };
    }

    setSelectedValues(updatedValues);
  };

  const handleSubmit = () => {
    onSelect(selectedValues);
    onClose();
  };

  const handleReset = () => {
    setSelectedValues({});
    setSearchTerm('');
  };

  const filteredData = data.map((dropdown) => ({
    ...dropdown,
    options: dropdown.options.filter((option) =>
      option.label?.toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  }));

  const modalClass = `modal fade ${open ? 'show d-block' : ''}`;
  const backdropClass = `${open ? 'modal-backdrop fade show' : 'd-none'}`;

  useEffect(() => {
    let updatedFilter = updateSelectedValue(selectedFilters, selectedValues);
    setSelectedValues(updatedFilter);
  }, [selectedFilters]);

  return (
    <>
      <div className={backdropClass} onClick={onClose} style={{ zIndex: 1040 }}></div>
      <div
        className={modalClass}
        tabIndex={-1}
        role="dialog"
        style={{ display: open ? 'block' : 'none', zIndex: 1050 }}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{title}</h5>
              <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              {filteredData.map((dropdown, index) => (
                <div key={index} className="mb-3">
                  <label className="form-label">{dropdown.label}</label>
                  {dropdown.multiselect ? (
                    <Select
                      closeMenuOnSelect={false}
                      components={animatedComponents}
                      isMulti
                      options={dropdown.options}
                      value={
                        Array.isArray(selectedValues[dropdown.label])
                          ? selectedValues[dropdown.label].map((option: any) => ({
                              value: option.value,
                              label: option.label,
                            }))
                          : []
                      }
                      onChange={(selectedOptions: any) => {
                        const values = Array.isArray(selectedOptions)
                          ? selectedOptions.map((option) => ({
                              value: option.value,
                              label: option.label,
                            }))
                          : [];
                        handleSelect(
                          dropdown.label,
                          values.map((v) => v.value),
                          values.map((v) => v.label),
                          true,
                        );
                      }}
                    />
                  ) : (
                    <Select
                      closeMenuOnSelect={true}
                      components={animatedComponents}
                      isMulti={false}
                      options={dropdown.options}
                      value={
                        selectedValues[dropdown.label]
                          ? {
                              value: selectedValues[dropdown.label].value,
                              label: selectedValues[dropdown.label].label,
                            }
                          : null
                      }
                      onChange={(selectedOption: any) => {
                        handleSelect(
                          dropdown.label,
                          selectedOption?.value || '',
                          selectedOption?.label || '',
                          false,
                        );
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                Reset
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSubmit}>
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DynamicDialogBox;
