import { UploadArea } from "../components/UploadArea";
import MockFiles from "../components/Data/mockFiles";
import FileCard from "../components/FileCard";

export default function ProjectPage() {
    return (<>

        <div className="  w-full bg-[#0b0f17] p-6 ">
            <div className="h-15 w-full bg-gray-800 rounded-lg flex flex-col gap-1 pl-25 mt-5">
                <h1 className="text-2xl  text-gray-100 font-bold">Assets and Resources</h1>
                <span className="text-gray-400 text-sm">Total 24 Active Repo</span>
            </div>

            <div className="mt-5 ml-12 ">
                <UploadArea />
            </div>

            <div className="mt-10 ">
                <h1 className="text-xl font-semibold mb-4 text-white">FILES</h1>

                <div className="grid grid-cols-3 gap-4">
                    {MockFiles.map((file) => (
                        <FileCard key={file.id} file={file} />
                    ))}
                </div>

            </div>

        </div>

    </>)
}