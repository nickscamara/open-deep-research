export interface StubChat {
  id: string;
  userId: string;
  visibility: string;
}

export interface StubState {
  session: { user: { id: string } } | null;
  chats: Record<string, StubChat>;
  updates: Array<{ chatId: string; visibility: string }>;
}

export declare const stubState: StubState;
export declare function resetStubState(): void;
