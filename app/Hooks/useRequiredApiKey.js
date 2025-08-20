'use client'
import { useEffect } from 'react';

export default function useRequiredAPIKey() {

    useEffect(() => {
    const value = localStorage.getItem("apiKey");
    if (!value) { 
        while (!localStorage.getItem("apiKey")) {
            alert("API key is required. Please enter a valid API key.");
            const apiKey = prompt("Please enter your API key:");
            if (apiKey) {
                localStorage.setItem("apiKey", apiKey);
            }
        }
    }
        }, []);
    }

