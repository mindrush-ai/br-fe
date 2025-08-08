import { QueryClient } from '@tanstack/react-query';
import api from '@/api';
import { QuotaNames } from '@/enum';


export const prefetchUserQuotaData = async (queryClient: QueryClient) => {
  try {
    const existingData = queryClient.getQueryData(['user', 'subscription', 'search_quota']);
    
    if (!existingData) {
      const response = await api.get('/auth/me/');
      const data = response.data;
      
      queryClient.setQueryData(['user', 'subscription', 'search_quota'], data);
      
      console.log('Prefetched user quota data successfully');
    }
  } catch (error) {
    console.error('Error prefetching user quota data:', error);
  }
};

export const invalidateUserQuotaData = (queryClient: QueryClient) => {
  queryClient.invalidateQueries({
    queryKey: ['user', 'subscription', 'search_quota']
  });
}; 