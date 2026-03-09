import {VoyageType} from "@/src/models/voyages/VoyageType";

interface SteeringRecordHeaderProps {
    voyageType: VoyageType,
    entryCount: number,
    totalHours: string,
    onBack?: () => void

}

function SteeringRecordHeader({voyageType, entryCount, totalHours, onBack}: SteeringRecordHeaderProps) {


}

export default SteeringRecordHeader;