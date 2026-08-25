import CustomRadioGroup from "../../../components/RadioGroup/RadioGroup";

interface FindVehicleRadioSelectorProps {
    onChange?: (selectedValue: string) => void;
    selected: "chassis_number" | "insurance_number" | "vehicle_number";
}
export const FindVehicleRadioSelector = function (props: FindVehicleRadioSelectorProps) {

    return (
        <div>
            <p>Find vehicle by *</p>
            <CustomRadioGroup
                selectedItem={props.selected}
                items={[
                    {
                        title: "Chassis Number",
                        value: "chassis_number",
                    },
                    { title: "Vehicle Number", value: "vehicle_number" },
                    { title: "Insurance Number", value: "insurance_number" },
                ]}
                handleChange={function (value: string): void {
                    props?.onChange?.(value);
                }}
            />
        </div>
    );
};
