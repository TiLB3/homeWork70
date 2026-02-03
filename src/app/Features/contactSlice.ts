import type {IContactAPI, IContactMutation, IContacts} from "../../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {axiosApi} from "../../axiosAPI.ts";

interface ContactSlice {
  contacts: IContacts[];
  contactDetail: IContacts | null;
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

export const getContactById = createAsyncThunk<IContactMutation | null, string>(
  "contact/getContactById",
  async (id) => {
    const {data: response} = await axiosApi.get<IContactMutation>(`/contacts/${id}.json`);

    if (response === null) return null;

    return response;
  }
);

export const {clearContact} = contactsSlice.actions;
export const contactReducer = contactsSlice.reducer;