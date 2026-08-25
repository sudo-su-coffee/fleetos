import { RiShareBoxLine } from 'react-icons/ri';
import { HTMLAttributes, useCallback } from 'react';
interface PinVehicleLocationFieldProps {
    title: string;
    text: string;
    buttonStyle?: any;
}
export const PinVehicleLocationField = ({
    title,
    text,
    ...props
}: PinVehicleLocationFieldProps & HTMLAttributes<HTMLButtonElement>) => {
    const RightIcon = useCallback(() => {
        return <span style={{ paddingRight: '1rem' }}>
            <RiShareBoxLine />
        </span>
    }, []);
    return (
        <div className={"pin-vehicle-container"}  >
            <label>{title}</label>
            <button {...props} style={props.buttonStyle} className={"pin-vehicle-location-button"}>
                <span className={"text-content"}>
                    {text ?? "button"}
                </span>
                <RightIcon />
            </button>
        </div>
    );
};
