import moment from 'moment'
import { useState } from 'react'
import Datetime from 'react-datetime'
import { trpc } from '../../../../../utils/trpc'
import "./CalenderSRAdmin.scss"

type Props = {
    row : any;
}

const CalenderSRAdmin= ({row, ...props}:Props) => {
    const [datetime,setDateAndTime] = useState<moment.Moment>(moment(row.resolutionDate ?? row.scheduleDate))
    const singleVal = trpc.ecosystem.servicerequestSingleValueChange.useMutation()

    return (
        <label className='admin-dtpicker' >
          <div >
        <Datetime
        timeFormat={true}
        closeOnSelect={true}
        closeOnClickOutside={true}
        timeConstraints={
          Object({
            minutes:{
              step:5
            }
          })
        }
        value ={moment(datetime)}
        onChange={
            (dateAndTime) => {
              if (moment.isMoment(dateAndTime))
                setDateAndTime(dateAndTime)
            }
        }
        dateFormat='hh:mmA - DD/MM/YYYY'
        onClose={
          () => {
           if (!(datetime.isSame(moment(row.resolutionDate ?? row.scheduleDate))) && (window.confirm("Are you sure you want to change the resolution date?"))){
              singleVal.mutate({
                requestId: row.requestID,
                value: datetime.valueOf().toString(),
                columnName: 'resolutionDate'
              },{
                onSuccess: (data) => {
                  console.log("onSuccess", data);
                },
                onError: (error) => {
                  console.log("onError", error);
                },
                onSettled: () => {
                },
              })
           }else{
            setDateAndTime(moment(row.resolutionDate ?? row.scheduleDate))
           }
          }
        }
        />
        </div>
        </label>
    )
}

export default CalenderSRAdmin