import { Upload } from "lucide-react"
export function UploadArea() {
    return (
        <>
            <div className="w-full max-w-4xl max-h-40.5 py-10 px-6 bg-black border border-white rounded-4xl flex justify-center items-center">

                <div className=" flex justify-center items-center flex-col w-full max-w-xl px-30 py-2">

                    <div className="flex justify-center items-center flex-col mb-5">
                        <h2 className="text-xl font-semibold text-gray-200">Drag and drop assets here</h2>
                        <span className="text-xs text-gray-500">Upload source files, design tokens, or
                            documentation.<br />Supports PDF, ZIP, JPG, and
                                Markdown files up to 50MB.</span> 
                    </div>

                    <button className=" h-8 w-38 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-black rounded-lg ">Browse Local Files</button>

                </div>
            </div>
        </>
    )
}   