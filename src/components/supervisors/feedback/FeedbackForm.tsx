import {useState} from "react";
import {Button, TextArea, XStack, YStack} from "tamagui";
import {colors} from "@/src/constants/style";

interface FeedbackFormProps {
    onSubmit: (notes: string, isApproved: boolean) => void
}

function FeedbackForm({onSubmit}: FeedbackFormProps) {
    const [notes, setNotes] = useState('')


    return (
        <YStack gap="$4" marginTop="$4">
            <SizableText size="$5" fontWeight="bold" color={colors.primary}>
                Feedback
            </SizableText>

            <TextArea size="$4" backgroundColor={colors.white} borderColor={colors.border}
            placeholder="Enter your feedback here..."
            onChangeText={setNotes} value={notes} color={colors.textPrimary} minHeight={120}/>

            <XStack space="$3" justifyContent="center" marginTop="$2">
                <Button flex={1} backgroundColor={colors.warning} onPress={() => onSubmit(notes, false)}
                >
                    Needs Redo
                </Button>
                <Button flex={1} backgroundColor={colors.success} onPress={() => onSubmit(notes, true)}>
                    Approve & Sign
                </Button>
            </XStack>
        </YStack>
    )
}

export default FeedbackForm;