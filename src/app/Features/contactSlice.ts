import type {IContactAPI, IContactMutation, IContacts} from "../../types";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction
} from "@reduxjs/toolkit";
import {axiosApi} from "../../axiosAPI.ts";
import type {RootState} from "../store/store.ts";

interface ContactSlice {
  contacts: IContacts[];
  contactDetail: IContacts | null;
  show: boolean;
  loading: {
    addContactLoading: boolean;
    deleteContactLoading: boolean;
    editContactLoading: boolean;
    getContactsLoading: boolean;
  }
}

const initialState: ContactSlice = {
  contacts: [],
  contactDetail: null,
  show: false,
  loading: {
    addContactLoading: false,
    deleteContactLoading: false,
    editContactLoading: false,
    getContactsLoading: false,
  }
}

const contactsSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    clearContact: (state) => {
      state.contactDetail = null;
    },
    showModal: (state, action: PayloadAction<boolean>) => {
      state.show = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllContacts.pending, (state) => {
      state.loading.getContactsLoading = true;
    });
    builder.addCase(fetchAllContacts.fulfilled, (state, {payload: data}) => {
      state.loading.getContactsLoading = false;
      state.contacts = data;
    });
    builder.addCase(fetchAllContacts.rejected, (state) => {
      state.loading.getContactsLoading = false;
    });


    builder.addCase(getContactById.pending, (state) => {
      state.loading.getContactsLoading = true;
    });
    builder.addCase(getContactById.fulfilled, (state, {payload: data}) => {
      state.loading.getContactsLoading = false;
      state.contactDetail = data;
    });
    builder.addCase(getContactById.rejected, (state) => {
      state.loading.getContactsLoading = false;
    });


    builder.addCase(addContact.pending, (state) => {
      state.loading.addContactLoading = true;
    });
    builder.addCase(addContact.fulfilled, (state) => {
      state.loading.addContactLoading = false;
    });
    builder.addCase(addContact.rejected, (state) => {
      state.loading.addContactLoading = false;
    });


    builder.addCase(deleteContactById.pending, (state) => {
      state.loading.deleteContactLoading = true;
    });
    builder.addCase(deleteContactById.fulfilled, (state) => {
      state.loading.deleteContactLoading = false;
    });
    builder.addCase(deleteContactById.rejected, (state) => {
      state.loading.deleteContactLoading = false;
    });


    builder.addCase(editContact.pending, (state) => {
      state.loading.editContactLoading = true;
    });
    builder.addCase(editContact.fulfilled, (state) => {
      state.loading.editContactLoading = false;
    });
    builder.addCase(editContact.rejected, (state) => {
      state.loading.editContactLoading = false;
    });
  }
})


export const fetchAllContacts = createAsyncThunk<IContacts[]>(
  "contact/fetchAllContacts",
  async () => {
    const {data: response} = await axiosApi.get<IContactAPI | null>("/contacts.json");

    if (response) {
      return Object.keys(response).map((contactId) => {
        return {
          ...response[contactId],
          id: contactId
        }
      });
    }

    return [];
  }
);

export const getContactById = createAsyncThunk<IContacts | null, string>(
  "contact/getContactById",
  async (id) => {
    const {data: response} = await axiosApi.get<IContactMutation>(`/contacts/${id}.json`);

    if (response === null) return null;

    return {
      ...response,
      id: id
    };
  }
);

export const addContact = createAsyncThunk<void, IContactMutation>(
  "contact/addContact",
  async (formContact) => {
    await axiosApi.post("/contacts.json", formContact);
  }
);

export const deleteContactById = createAsyncThunk<void, string>(
  "contact/deleteContactById",
  async (id) => {
    await axiosApi.delete(`/contacts/${id}.json`);
  }
);


export const editContact = createAsyncThunk<void, {
  id: string,
  editedContact: IContactMutation
}>(
  "contact/editContact",
  async ({id, editedContact}) => {
    await axiosApi.put(`/contacts/${id}.json`, editedContact);
  }
);

export const getContacts = (state: RootState) => state.contact.contacts;
export const getContactDetail = (state: RootState) => state.contact.contactDetail;
export const getLoadingContacts = (state: RootState) => state.contact.loading.getContactsLoading;
export const getLoadingAdd = (state: RootState) => state.contact.loading.addContactLoading;
export const getLoadingDelete = (state: RootState) => state.contact.loading.deleteContactLoading;
export const getLoadingEdit = (state: RootState) => state.contact.loading.editContactLoading;
export const getIsShowModal = (state: RootState) => state.contact.show;

export const {clearContact, showModal} = contactsSlice.actions;
export const contactReducer = contactsSlice.reducer;