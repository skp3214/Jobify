import axios from 'axios';
import { useEffect, useState } from "react";
import { UseFetchReturn } from "../types";

const RAPID_API_KEY = process.env.EXPO_PUBLIC_RAPID_API_KEY;

const useFetch = <T = any>(endpoint: string, query: Record<string, string | number>): UseFetchReturn<T> => {
    const [data, setData] = useState<T[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const options = {
        method: 'GET',
        url: `https://jsearch.p.rapidapi.com/${endpoint}`,
        params: { ...query },
        headers: {
            'X-RapidAPI-Key': RAPID_API_KEY || '',
            'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
        }
    };

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.request(options);
            setData(response.data.data)
            setIsLoading(false)
        } catch (error) {
            setError(error instanceof Error ? error : new Error('An error occurred'));
            alert('There is an error')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(()=>{
        fetchData();
    },[])

    const refetch=()=>{
        setIsLoading(true);
        fetchData();
    }
    return { data, isLoading, error, refetch};
}

export default useFetch;