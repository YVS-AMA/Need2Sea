interface ResultQRCodeProps {
    payload: string
}

function ResultQRCode({payload}: ResultQRCodeProps) {
    return (
        <YStack alignItems="center" space="$4" marginTop="$6" padding="$4" backgroundColor={colors.white}
                borderRadius="$4">
            <SizableText size="$5" fontWeight="bold" color={colors.success}>
                Signed Successfully!
            </SizableText>
            <SizableText size="$3" color={colors.textSecondary} textAlign="center">
                Have the student scan this code to sync the approval to their device.
            </SizableText>

            <QRCode
                value={payload}
                size={200}
                color={colors.textPrimary}
                backgroundColor={colors.white}
            />
        </YStack>
    );
}

export default ResultQRCode;