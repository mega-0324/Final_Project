import { useState, useEffect } from "react";
import { Bell, Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { toast } from "sonner";
import * as signalR from "@microsoft/signalr";

export const NotificationBell = () => {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const fetchNotifications = async () => {
        try {
            const data = await api.getNotifications();
            setNotifications(data);
            setUnreadCount(data.filter((n: any) => !n.isRead).length);
        } catch (error) {
            console.error("Failed to load notifications", error);
        }
    };

    useEffect(() => {
        fetchNotifications();

        const connection = new signalR.HubConnectionBuilder()
            .withUrl("http://localhost:5247/notificationHub")
            .withAutomaticReconnect()
            .build();

        connection.on("ReceiveNotification", (notification) => {
            setNotifications(prev => [notification, ...prev]);
            setUnreadCount(prev => prev + 1);
            toast.success(notification.title, { description: notification.message });
        });

        connection.start().catch(err => console.error("SignalR Connection Error: ", err));

        return () => {
            connection.stop();
        };
    }, []);

    const handleToggleRead = async (id: number, currentReadStatus: boolean) => {
        try {
            const res = await api.toggleNotificationRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: res.isRead } : n));
            setUnreadCount(prev => currentReadStatus ? prev + 1 : Math.max(0, prev - 1));
        } catch (error) {
            toast.error("Failed to update notification status");
        }
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-background" />
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
                <div className="flex items-center justify-between p-4 border-b">
                    <h3 className="font-semibold text-sm">Notifications</h3>
                    <span className="text-xs text-muted-foreground">{unreadCount} unread</span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                    {notifications.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">No notifications yet</div>
                    ) : (
                        notifications.map((n) => (
                            <div key={n.id} className={`p-4 border-b last:border-0 flex gap-3 ${!n.isRead ? 'bg-primary/5' : ''}`}>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">{n.title}</p>
                                    <p className="text-xs text-muted-foreground">{n.message}</p>
                                    <p className="text-[10px] text-muted-foreground">{new Date(n.createdAt).toLocaleString()}</p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={`h-6 text-[10px] px-2 ${n.isRead ? 'text-muted-foreground' : 'text-primary font-bold'}`}
                                    onClick={() => handleToggleRead(n.id, n.isRead)}
                                >
                                    {n.isRead ? "Mark Unread" : "Mark Read"}
                                </Button>
                            </div>
                        ))
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
};
