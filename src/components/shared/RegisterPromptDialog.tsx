'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';

export function RegisterPromptDialog({ open }: { open: boolean }) {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (open) {
            // Add a small delay to ensure the user sees their results before the dialog pops up.
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [open]);

    return (
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Enjoying the Demo?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Register for a free account to save your progress, track your performance, and unlock all features like bookmarks and personalized insights.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Continue as Guest</AlertDialogCancel>
                    <AlertDialogAction onClick={() => router.push('/register')}>
                        Register Now
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
