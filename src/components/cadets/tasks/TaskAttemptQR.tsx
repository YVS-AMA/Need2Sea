import QRCode from 'react-native-qrcode-svg'
import {useQRPayload} from "@/src/hooks/useQRPayload";
import {SizableText, View} from "tamagui";
import Task from "@/src/models/Task";
import TaskAttempt from "@/src/models/TaskAttempt";
import UserInformation from "@/src/models/UserInformation";

interface TaskAttemptQRProps {
    task: Task,
    attempt: TaskAttempt,
    userInformation: UserInformation,
}

export function TaskAttemptQR({ task, attempt, userInformation } : TaskAttemptQRProps) {
    const { payload, expiresIn } = useQRPayload(task, attempt, userInformation)

    if (!payload) return <SizableText>QR code expired. Regenerate to try again.</SizableText>

    return (
        <View>
            <QRCode value={payload} size={250} />
    <SizableText>Expires in {expiresIn}s</SizableText>
    </View>
)
}