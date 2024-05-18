import { useRef, useEffect } from 'react';
import { useController, useFormContext } from 'react-hook-form';

// ----------------------------------------------------------------------

import { Editor } from '@tinymce/tinymce-react';

// ----------------------------------------------------------------------

import { EditorProps } from '../editor';

// ----------------------------------------------------------------------

interface Props extends EditorProps {
    name: string;
}

const stripTags = (str: string) => {
    if (!str) return str;

    if (str === null || str === "") return false;
    // else str = str.toString();

    if (str.includes("<img")) return str;

    return str.replace(/(<([^>]+)>)/gi, "");
};

export default function RHFEditorTinyMCE({ name, helperText, ...other }: Props) {
    const {
        control,
        watch,
        setValue,
        formState: { isSubmitSuccessful },
    } = useFormContext();

    const values = watch();

    useEffect(() => {
        if (values[name] === '<p><br></p>') {
            setValue(name, '', {
                shouldValidate: !isSubmitSuccessful,
            });
        }
    }, [isSubmitSuccessful, name, setValue, values]);

    const editorRef = useRef(null);

    const { field } = useController({
        name,
        control,
        defaultValue: values[name],
        rules: {
            validate: (value) => {
                const content = stripTags(value);

                if (!content && editorRef && editorRef.current) {
                    return "Text in this field is required.";
                }

                return true;
            }
        }
    });
    const { onChange, ...newField } = field;
    return (
        <Editor
            apiKey={import.meta.env.VITE_TINY_EDITOR}
            init={{
                height: 500,
                menubar: false,
                plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                    'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
                ],
                toolbar: 'undo redo | blocks | ' +
                    'bold italic forecolor | alignleft aligncenter ' +
                    'alignright alignjustify | bullist numlist outdent indent | ' +
                    'removeformat | help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
            }}
            onInit={(_evt: any, editor: any) => {
                editorRef.current = editor
                return editor
            }}
            {...newField}
            onEditorChange={onChange}

        />
    );
}
