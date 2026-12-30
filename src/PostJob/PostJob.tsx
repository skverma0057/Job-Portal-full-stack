import SelectInput from "./SelectInput";
import { fields } from "../Data/PostJob";
import { TagsInput } from '@mantine/core';
import TextEditor from "./RichTextEditor";
import {  Button } from '@mantine/core';

const PostJob = () => {
    const select= fields;
    return (
        <div className="w-4/5 mx-auto">
            <div className="text-2xl font-semibold">post job</div>
            <div className="flex flex-col gap-5 mt-5">
                <div className="flex gap-10 mb-5 [&>*]:w-1/2" >
                    <SelectInput {...select[0]} />
                    <SelectInput {...select[1]} />
                </div>
                 <div className="flex gap-10 mb-5 [&>*]:w-1/2" >
                    <SelectInput {...select[2]} />
                    <SelectInput {...select[3]} />
                </div> <div className="flex gap-10 mb-5 [&>*]:w-1/2" >
                    <SelectInput {...select[4]} />
                    <SelectInput {...select[5]} />
                </div>
                <TagsInput label="skills" placeholder="Enter skill " clearable acceptValueOnBlur  splitChars={[',', ' ', '|']} />
                <div className="[&_button[data-active='true']]:!text-brightSun-400 [&_button[data-active='true']]:!bg-brightSun-400/20">
                    <div className="text-sm font-medium"> Job Description </div>
                    <TextEditor />
                </div>
                <div className="flex gap-4  align-center justify-center ">
                    <Button   color="brightSun.4" variant="light" radius="sm" >
                        Publish job
                    </Button><Button   color="brightSun.4" variant="outline" radius="sm" >
                        Save as Draft
                    </Button>
                    
                </div>

            </div>
        </div>
    )
}
export default PostJob;