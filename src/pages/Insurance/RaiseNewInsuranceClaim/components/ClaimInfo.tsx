import { useEffect, memo } from 'react';
import { trpc } from '../../../../utils/trpc';
import { BsFillFileEarmarkTextFill } from 'react-icons/bs';
import { BiSelection } from 'react-icons/bi';
import { InsuranceClaimInstructionRenderer } from './InsuranceClaimInstructionRenderer';
import CustomLoader from '../../../../components/CustomLoader';
interface ClaimInfoProps {
    heading: string;
    claimType: string;
}

export const ClaimInfo = memo(function ({ heading, claimType }: ClaimInfoProps) {
    const claimResponse = trpc.insurance.getInsuranceClaimInstructions.useQuery({ claimType }, { enabled: false });

    useEffect(() => {
        if (claimType) {
            claimResponse.refetch();

        }
    }, [claimType])

    return <div className={"claim-wrapper"}>
        <div className={"heading-wrapper"}>
            <div className={"claim-heading-icon-wrapper"}>
                <BsFillFileEarmarkTextFill color="#49919E" />
            </div>
            <p>{heading}</p>
        </div>
        <div className={"claim-body"}>
            {!claimType && (
                <div className={"not-selected-message"}>
                    <BiSelection />
                    <p>Please select a claim type first</p>
                </div>
            )}
            {claimResponse.isLoading && claimType && (
                <CustomLoader />
            )}
            {claimType && claimResponse.isSuccess && claimResponse.data.data && (
                <InsuranceClaimInstructionRenderer items={claimResponse.data.data} />
            )}
        </div>
    </div>
});
