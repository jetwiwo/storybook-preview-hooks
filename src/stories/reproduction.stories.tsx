import { useState } from 'react';
import type { Meta } from '@storybook/react-vite';
import type { StoryObj } from '@storybook/react';
import { useState as sbUseState } from 'storybook/preview-api';

import { useArgs } from 'storybook/preview-api';

type ReproStoryArgs = {
    value: boolean;
};

// Remove the decorator and use useArgs directly in the story function
const meta = {
    title: 'Debug/reproduction',
    argTypes: {
        value: {
            control: {
                type: 'boolean',
            },
        },
    },
    args: {
        value: false,
    },
} satisfies Meta<ReproStoryArgs>;
export default meta;

type Story = StoryObj<typeof meta>;
export const BreaksInRenderProp: Story = {
    args: {
        value: 'set',
    },
    render: () => {
        const [args] = useArgs<ReproStoryArgs>();
        const [valueState, setValueState] = useState(false);

        return (
            <>
                <button
                    type="button"
                    onClick={() => {
                        setValueState(!valueState); // Commenting out this line will make the issue go away
                    }}
                >
                    Click to break
                </button>
            </>
        );
    },
};
export const BreaksWhenExportFunction = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // @ts-ignore
    const [args] = useArgs<ReproStoryArgs>();
    const [valueState, setValueState] = useState(false);
    const [valueStateSb, setValueStateSb] = sbUseState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setValueState(!valueState); // Commenting out this line will make the issue go away
                }}
            >
                Click to break
            </button>
        </>
    );
};

export const BreaksWithOtherHookFunction = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // @ts-ignore
    const [args] = useArgs<ReproStoryArgs>();
    const [valueState, setValueState] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setValueState(!valueState); // Commenting out this line will make the issue go away
                }}
            >
                Click to break
            </button>
        </>
    );
};

export const NotBrokenWithNoUseArgsStory = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // @ts-ignore
    const [valueState, setValueState] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setValueState(!valueState); // Commenting out this line will make the issue go away
                }}
            >
                Click to break
            </button>
        </>
    );
};

export const NotBrokenWithNoSetValueStateStory = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // @ts-ignore
    const [args, setArgs] = useArgs<ReproStoryArgs>();

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setArgs({ value: !args.value }); // Commenting out this line will make the issue go away
                }}
            >
                Click to break
            </button>
        </>
    );
};

export const NotBrokenWithSbUseStateStory = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // @ts-ignore
    const [args] = useArgs<ReproStoryArgs>();
    const [valueState, setValueState] = sbUseState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    setValueState(!valueState); // Commenting out this line will make the issue go away
                }}
            >
                Click to break
            </button>
        </>
    );
};
