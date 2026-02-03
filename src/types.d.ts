export interface IContacts {
  name: string;
  phone: string;
  email: string;
  photo: string;
  id: string;
}

export type IContactMutation = Omit<IContacts, 'id'>;

export interface IContactAPI {
  [key: string]: IContactMutation;
}