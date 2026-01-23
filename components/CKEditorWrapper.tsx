'use client';

import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

interface CKEditorWrapperProps {
    content: string;
    onChange: (data: string) => void;
}

export default function CKEditorWrapper({ content, onChange }: CKEditorWrapperProps) {
    return (
        <div className="ck-content-wrapper text-black">
            {/* 
                NOTE: CKEditor 5 Classic build is primarily designed for light mode.
                For dark mode support, we force text to be black inside the editor 
                or we would need custom CSS overrides which can be extensive.
             */}
            <CKEditor
                editor={ClassicEditor}
                data={content}
                onChange={(event, editor) => {
                    const data = editor.getData();
                    onChange(data);
                }}
                config={{
                    licenseKey: 'GPL', // Required for Open Source version
                    toolbar: [
                        'heading',
                        '|',
                        'bold',
                        'italic',
                        'link',
                        'bulletedList',
                        'numberedList',
                        'blockQuote',
                        'undo',
                        'redo'
                    ]
                }}
            />
            <style jsx global>{`
                .ck-editor__editable_inline {
                    min-height: 400px;
                }
                
                /* CKEditor 5 Dark Mode Overrides */
                :root {
                    --ck-color-base-border: #27272a;
                    --ck-color-toolbar-background: #18181b;
                    --ck-color-toolbar-border: #27272a;
                    --ck-color-base-background: #18181b;
                    --ck-color-base-foreground: #fafafa;
                    --ck-color-text: #fafafa;
                    --ck-color-button-default-background: transparent;
                    --ck-color-button-default-hover-background: #27272a;
                    --ck-color-button-default-active-background: #27272a;
                    --ck-color-button-on-background: #3f3f46;
                    --ck-color-button-on-hover-background: #3f3f46;
                    --ck-color-button-on-active-background: #3f3f46;
                    --ck-color-list-background: #18181b;
                    --ck-color-list-button-hover-background: #27272a;
                    --ck-color-dropdown-panel-background: #18181b;
                    --ck-color-input-background: #18181b;
                    --ck-color-input-border: #27272a;
                    --ck-color-panel-background: #18181b;
                    --ck-color-panel-border: #27272a;
                }

                /* Text Color Fix inside Editor */
                .ck-content {
                    color: #fafafa !important;
                    background-color: #18181b !important;
                }
                
                /* Scrollbar for editor */
                .ck-content::-webkit-scrollbar {
                    width: 8px;
                }
                .ck-content::-webkit-scrollbar-track {
                    background: #18181b; 
                }
                .ck-content::-webkit-scrollbar-thumb {
                    background: #3f3f46; 
                    border-radius: 4px;
                }
            `}</style>
        </div>
    );
}
