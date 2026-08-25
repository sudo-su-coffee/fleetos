import * as Yup from 'yup';
export const InsuranceClaimValidationSchema = Yup.object({
    claim_type: Yup.string().required("Claim type is required"),
    find_by: Yup.mixed().oneOf(["chassis_number", "vehicle_number", "insurance_number"]).required("Find by is required"),
    description: Yup.string().required("Description is a required field."),
    vehicle_at: Yup.string().required("Vehicle at is a required field."),
    latitude: Yup.number().required("Latitude is a required."),
    longitude: Yup.number().required("Longitude is required."),
    timestamp: Yup.string().required("Timestamp is reqired"),
    image_paths: Yup.array().required("images are required."),
    address: Yup.string().required("Address is required."),
    number: Yup.string().required("Number is required"),
})

export const InsuranceClaimValidationSchemaForUpdate = InsuranceClaimValidationSchema.shape({
    status: Yup.mixed().oneOf(["New", "Sent to IP", "Rejected", "Claimed", "Pending"]).required(),
    settled_amount: Yup.number().required(),
    id: Yup.number().required(),
})

export type InsuranceClaimValidationSchemaForUpdate = Yup.InferType<typeof InsuranceClaimValidationSchemaForUpdate>;

export type InsuranceClaimValidationSchema = Yup.InferType<typeof InsuranceClaimValidationSchema>;