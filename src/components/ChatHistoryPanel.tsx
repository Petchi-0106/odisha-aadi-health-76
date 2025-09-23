import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { History, MessageCircle, Trash2, Plus } from "lucide-react";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { useSafeLanguage } from "@/contexts/SafeLanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export const ChatHistoryPanel = () => {
  const {
    chatSessions,
    currentSessionId,
    setCurrentSessionId,
    createNewChatSession,
    deleteChatSession
  } = useUserPreferences();
  const { t } = useSafeLanguage();

  const handleNewChat = () => {
    createNewChatSession();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const getPreviewText = (messages: any[]) => {
    const lastUserMessage = messages.slice().reverse().find(msg => msg.type === 'user');
    return lastUserMessage?.content.substring(0, 50) + (lastUserMessage?.content.length > 50 ? '...' : '') || 'New conversation';
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2 text-lg">
            <History className="w-5 h-5 text-health-primary" />
            <span>{t('history.chat_history')}</span>
          </CardTitle>
          <Button onClick={handleNewChat} size="sm" variant="health">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px] px-4">
          <div className="space-y-2">
            <AnimatePresence>
              {chatSessions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">{t('history.no_history')}</p>
                  <Button onClick={handleNewChat} variant="outline" size="sm" className="mt-2">
                    {t('history.start_new')}
                  </Button>
                </div>
              ) : (
                chatSessions.map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-3 rounded-lg border cursor-pointer hover:shadow-md transition-all group ${
                      currentSessionId === session.id 
                        ? 'border-health-primary bg-health-primary/5' 
                        : 'border-border hover:border-health-primary/50'
                    }`}
                    onClick={() => setCurrentSessionId(session.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <MessageCircle className="w-3 h-3 text-health-primary flex-shrink-0" />
                          <h4 className="text-sm font-medium truncate">
                            {session.title}
                          </h4>
                      {currentSessionId === session.id && (
                        <Badge variant="secondary" className="text-xs">
                          {t('status.active')}
                        </Badge>
                      )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {getPreviewText(session.messages)}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">
                            {formatDate(session.createdAt)}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {session.messages.length} messages
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteChatSession(session.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};