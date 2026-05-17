/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */


import { ListNode } from "../utils/leetcode";

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    const head = {
        next: null,
        val: 0,
    } as ListNode;

    let ptr = head;
    let jin = 0;

    while (l1 !== null || l2 !== null) {
        if (l1 !== null) {
            jin += l1.val;
            l1 = l1.next;
        }    

        if (l2 !== null) {
            jin+=l2.val;
            l2 = l2.next;
        }

        ptr.next = new ListNode(jin%10,null);
        ptr = ptr.next;

        jin = Math.floor(jin / 10);
    }

    if (jin > 0) {
        ptr.next = new ListNode(jin, null);
    }

    return head.next;
};