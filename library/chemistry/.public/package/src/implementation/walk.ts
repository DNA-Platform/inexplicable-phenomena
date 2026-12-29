import type { ReactNode, ReactElement } from 'react';

export type ElementVisitor = (
    element: ReactElement<any>,
    children: ReactNode,
    pair?: ReactElement<any>
) => ReactNode;

export type NodeCallback = (node: ReactNode) => void;

export function walk(
    node: ReactNode,
    visit: ElementVisitor,
    pair?: ReactNode,
    each?: NodeCallback
): ReactNode {
    if (each) each(node);
    if (node == null) return node;
    if (typeof node !== 'object') return node;
    if (Array.isArray(node)) {
        const paired = Array.isArray(pair) && pair.length === node.length
            ? pair as ReactNode[]
            : undefined;
        if (paired) {
            // Paired walk: if the walk of every element returns its cached
            // counterpart, return the cached array, so that outer visits treat it
            // as unchanged. A new array is allocated only when an element differs.
            let modified = false;
            const result: ReactNode[] = new Array(node.length);
            for (let i = 0; i < node.length; i++) {
                const walked = walk(node[i], visit, paired[i], each);
                result[i] = walked;
                if (walked !== paired[i]) modified = true;
            }
            return modified ? result : paired;
        }
        // There is no paired array, so this is the standard lazy walk.
        for (let i = 0; i < node.length; i++) {
            const walked = walk(node[i], visit, undefined, each);
            if (walked !== node[i]) {
                const result = node.slice(0, i);
                result.push(walked);
                for (let j = i + 1; j < node.length; j++)
                    result.push(walk(node[j], visit, undefined, each));
                return result;
            }
        }
        return node;
    }
    const element = node as ReactElement<any>;
    const pairedEl = (pair && typeof pair === 'object' && !Array.isArray(pair))
        ? pair as ReactElement<any> : undefined;
    const children = element.props?.children;
    const pairedChildren = pairedEl?.props?.children;
    const walked = children !== undefined
        ? walk(children, visit, pairedChildren, each)
        : undefined;
    return visit(element, walked, pairedEl);
}
