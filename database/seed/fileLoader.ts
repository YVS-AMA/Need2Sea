import {Asset} from "expo-asset";

export async function loadSeedFile(filename: string): Promise<string> {
    try {
        const asset = Asset.fromModule(require(`../../assets/seed-data/${filename}`))
        await asset.downloadAsync()
        const response = await fetch(asset.localUri)
        return await response.text()
    } catch (e) {
        console.error('Error loading seed file:', e)
        throw e
    }
}
