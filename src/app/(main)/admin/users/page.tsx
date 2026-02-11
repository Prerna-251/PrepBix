'use client';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { useIsAdmin } from '@/hooks/use-is-admin';

export default function AdminUsersPage() {
    const firestore = useFirestore();
    const { isAdmin, isLoading: isAdminLoading } = useIsAdmin();

    const usersQuery = useMemoFirebase(() => {
        // Only build the query if we know the user is an admin
        if (!firestore || !isAdmin || isAdminLoading) return null;
        return query(collection(firestore, 'users'));
    }, [firestore, isAdmin, isAdminLoading]);

    const { data: users, isLoading: usersLoading } = useCollection(usersQuery);

    const isLoading = isAdminLoading || usersLoading;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">User Management</CardTitle>
                <CardDescription>View and manage all registered users on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <p>Loading users...</p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Registration Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users?.map((user: any) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarFallback>{(user.name?.[0] || user.email?.[0] || 'U').toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{user.name || 'No Name'}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.email || 'No Email'}</TableCell>
                                    <TableCell>
                                        <Badge variant={user.roleId === 'admin' ? 'destructive' : 'secondary'}>{user.roleId || 'user'}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        {user.registrationDate ? format(new Date(user.registrationDate), 'PPP') : 'N/A'}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
