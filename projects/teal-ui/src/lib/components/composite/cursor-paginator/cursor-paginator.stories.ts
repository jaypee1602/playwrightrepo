import { CommonModule } from '@angular/common';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor } from '@storybook/test';

import { TealUICursorPaginatorComponent } from '@teal-ui';
import { CursorPageInfo } from './cursor-paginator.interface';


export default {
    title: 'Composite/CursorPaginator',
    component: TealUICursorPaginatorComponent,
    tags: ['autodocs'],
    decorators: [
        moduleMetadata({
            imports: [CommonModule, TealUICursorPaginatorComponent],
        }),
    ],
    argTypes: {
        pageInfo: {
            control: { type: 'object' },
            description: 'Information about the current page',
        },
        onPageChange: { action: 'onPageChange' },
    },
    args: {
        onPageChange: fn(),
    },
} as Meta;

type Story = StoryObj<TealUICursorPaginatorComponent>;

export const Default = {
    args: {
        pageInfo: {
            hasNextPage: true,
            hasPreviousPage: true,
            startCursor: 'start',
            endCursor: 'end',
        } as CursorPageInfo,
    },
    play: async ({ args, canvasElement }) => {

        await userEvent.click(canvasElement.querySelector('button[name="first-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenNthCalledWith(1, { cursor: null, pageType: "Next" }));

        await userEvent.click(canvasElement.querySelector('button[name="previous-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenNthCalledWith(2, { cursor: "start", pageType: "Previous" }));

        await userEvent.click(canvasElement.querySelector('button[name="next-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenNthCalledWith(3, { cursor: "end", pageType: "Next" }));

        // jump away from the button to avoid focus on preview
        await userEvent.tab();

    },
};

export const NoPreviousPage = {
    args: {
        pageInfo: {
            hasNextPage: true,
            hasPreviousPage: false,
            startCursor: 'start',
            endCursor: 'end',
        } as CursorPageInfo,
    },
    play: async ({ args, canvasElement }) => {

        await userEvent.click(canvasElement.querySelector('button[name="first-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenCalledTimes(0));

        await userEvent.click(canvasElement.querySelector('button[name="previous-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenCalledTimes(0));

        await userEvent.click(canvasElement.querySelector('button[name="next-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenNthCalledWith(1, { cursor: "end", pageType: "Next" }));

        // jump away from the button to avoid focus on preview
        await userEvent.tab();

    },
};

export const NoNextPage = {
    args: {
        pageInfo: {
            hasNextPage: false,
            hasPreviousPage: true,
            startCursor: 'start',
            endCursor: 'end',
        } as CursorPageInfo,
    },
    play: async ({ args, canvasElement }) => {

        await userEvent.click(canvasElement.querySelector('button[name="first-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenNthCalledWith(1, { cursor: null, pageType: "Next" }));

        await userEvent.click(canvasElement.querySelector('button[name="previous-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenNthCalledWith(2, { cursor: "start", pageType: "Previous" }));

        await userEvent.click(canvasElement.querySelector('button[name="next-page"]'));
        await waitFor(() => expect(args.onPageChange).toHaveBeenCalledTimes(2));

        // jump away from the button to avoid focus on preview
        await userEvent.tab();

    },
};

export const NoPages = {
    args: {
        pageInfo: {
            hasNextPage: false,
            hasPreviousPage: false,
            startCursor: 'start',
            endCursor: 'end',
        } as CursorPageInfo,
    },
    play: async ({ args, canvasElement }) => {

        await userEvent.click(canvasElement.querySelector('button[name="first-page"]'));
        await userEvent.click(canvasElement.querySelector('button[name="previous-page"]'));
        await userEvent.click(canvasElement.querySelector('button[name="next-page"]'));

        await waitFor(() => expect(args.onPageChange).not.toHaveBeenCalled());

        // jump away from the button to avoid focus on preview
        await userEvent.tab();

    },
};
