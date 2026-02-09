import { useState } from 'react';
import type { Meta } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';

type ReproStoryArgs = {
    value: string;
};

// Remove the decorator and use useArgs directly in the story function
const meta = {
    title: 'Debug/reproduction',
    argTypes: {
        value: {
            control: {
                type: 'text',
            },
        },
    },
    args: {
        value: `test`,
    },
} satisfies Meta<ReproStoryArgs>;
export default meta;

export const ReproStory = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // @ts-ignore
    const [args] = useArgs<ReproStoryArgs>();
    const [valueState, setValueState] = useState(false);

    return (
        <>
            <button type="button"
                onClick={() => {
                    setValueState(!valueState); // Commenting out this line will make the issue go away
                }}
            >Click to break</button>
        </>
    );
};
