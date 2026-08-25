import { createAsyncThunk } from "@reduxjs/toolkit";
import { nestService } from "../api/axios";

type ApiResponse<T> = T[];
export const createApiThunk = <T>(
  name: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string
) => {
  // Use void as the argument type for GET requests and any for others
  return createAsyncThunk<T[], any | void, { rejectValue: string }>(
    name,
    async (postData: any = null, { rejectWithValue }) => {
      try {
        let response;
        switch (method) {
          case 'GET':
            response = await nestService.get<ApiResponse<T>>(url);
            break;
          case 'POST':
            response = await nestService.post<ApiResponse<T>>(url, postData || {});
            break;
          case 'PUT':
            response = await nestService.put<ApiResponse<T>>(url, postData || {});
            break;
          case 'DELETE':
            response = await nestService.delete<ApiResponse<T>>(url, { data: postData || {} });
            break;
          default:
            throw new Error(`Method not supported`);
        }
        return response.data || [];
      } catch (error: any) {
        return rejectWithValue(
          error.response?.data?.message || `Failed to fetch ${name}`
        );
      }
    }
  );
};
