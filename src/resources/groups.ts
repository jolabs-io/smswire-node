import type { AddMembersResult, CreateGroupParams, Group, GroupList, GroupMember, GroupMemberInput, GroupMemberPage, ListMembersParams, UpdateGroupParams } from '../types';
import type { Call } from './messages';

/** The workspace's contact groups: every project's key sees the same ones. */
export class Groups {
  constructor(
    private readonly call: Call,
    private readonly base: string,
  ) {}

  /** With `keywords`, someone who texts one of them (the whole text) to a workspace phone joins. */
  create(params: CreateGroupParams): Promise<Group> {
    return this.call({ method: 'POST', path: this.base, body: params, idempotent: false });
  }

  list(): Promise<GroupList> {
    return this.call({ method: 'GET', path: this.base, idempotent: true });
  }

  get(id: string): Promise<Group> {
    return this.call({ method: 'GET', path: this.one(id), idempotent: true });
  }

  /** Absent fields stay as they are; `keywords: []` turns joining by text off. */
  update(id: string, params: UpdateGroupParams): Promise<Group> {
    return this.call({ method: 'PATCH', path: this.one(id), body: params, idempotent: true });
  }

  /** The group goes; its contacts stay. */
  async delete(id: string): Promise<void> {
    await this.call({ method: 'DELETE', path: this.one(id), idempotent: true });
  }

  /** One page of members, alphabetically; pass `next_cursor` back as `cursor` for the next. */
  listMembers(id: string, params: ListMembersParams = {}): Promise<GroupMemberPage> {
    return this.call({ method: 'GET', path: `${this.one(id)}/members`, query: params, idempotent: true });
  }

  /** Every member, fetching pages as you iterate. */
  async *listAllMembers(id: string, params: Omit<ListMembersParams, 'cursor'> = {}): AsyncGenerator<GroupMember> {
    let cursor: string | undefined;
    do {
      const page = await this.listMembers(id, { ...params, cursor });
      yield* page.data;
      cursor = page.next_cursor ?? undefined;
    } while (cursor);
  }

  /** Adds people by number; new numbers become contacts (a given name replaces theirs, fields merge). */
  addMembers(id: string, members: GroupMemberInput[]): Promise<AddMembersResult> {
    return this.call({ method: 'POST', path: `${this.one(id)}/members`, body: { members }, idempotent: true });
  }

  /** Takes the number out of the group; the contact stays. */
  async removeMember(id: string, phone: string): Promise<void> {
    await this.call({ method: 'DELETE', path: `${this.one(id)}/members/${encodeURIComponent(phone)}`, idempotent: true });
  }

  private one(id: string) {
    return `${this.base}/${encodeURIComponent(id)}`;
  }
}
