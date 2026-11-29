
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import AppShell from "../../components/AppShell";
import { SectionCard } from "../../components/UI";

const USER_ID = 1;

type Room = {
  room_id: number;
  room_name: string;
  description: string | null;
  project_name: string | null;
  creator_name: string;
  created_by: number;
  member_count: number;
  message_count: number;
  last_message: string | null;
  created_at: string;
};

type Message = {
  message_id: number;
  room_id: number;
  user_id: number;
  message: string;
  sender_name: string;
  created_at: string;
};

export default function DiscussionListScreen() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const [search, setSearch] = useState("");
  const [messageInput, setMessageInput] = useState("");

  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);
  const [sending, setSending] = useState(false);

  // LOAD ROOMS
  async function loadRooms() {
    try {
      const response = await fetch(
        `/api/discussions/list?user_id=${USER_ID}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load rooms");
      }

      setRooms(result.data || []);
    } catch (error) {
      console.error("Load Rooms Error:", error);
      window.alert("Failed to load discussion rooms");
    } finally {
      setLoading(false);
    }
  }

  // LOAD CHAT
  async function loadMessages(room_id: number) {
    setChatLoading(true);

    try {
      const response = await fetch(
        `/api/discussions/list?user_id=${USER_ID}&room_id=${room_id}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load messages");
      }

      setMessages(result.data || []);
    } catch (error) {
      console.error("Load Messages Error:", error);
      window.alert("Failed to load messages");
    } finally {
      setChatLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();
  }, []);

  // OPEN ROOM
  function openRoom(room: Room) {
    setSelectedRoom(room);
    setMessages([]);
    loadMessages(room.room_id);
  }

  // SEND MESSAGE
  async function sendMessage() {
    if (!selectedRoom || !messageInput.trim() || sending) {
      return;
    }

    const text = messageInput.trim();

    setSending(true);

    try {
      const response = await fetch("/api/discussions/list", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_id: selectedRoom.room_id,
          user_id: USER_ID,
          message: text,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message");
      }

      setMessageInput("");

      await loadMessages(selectedRoom.room_id);
      await loadRooms();
    } catch (error) {
      console.error("Send Message Error:", error);
      window.alert("Failed to send message");
    } finally {
      setSending(false);
    }
  }

  // EDIT ROOM
  async function editRoom(room: Room) {
    const newName = window.prompt(
      "New room name:",
      room.room_name
    );

    if (newName === null || !newName.trim()) {
      return;
    }

    const newDescription = window.prompt(
      "New description:",
      room.description || ""
    );

    if (newDescription === null) {
      return;
    }

    try {
      const response = await fetch("/api/discussions/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_id: room.room_id,
          user_id: USER_ID,
          room_name: newName.trim(),
          description: newDescription.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        window.alert(result.message || "Failed to update room");
        return;
      }

      window.alert("Room updated successfully");

      await loadRooms();

      if (selectedRoom?.room_id === room.room_id) {
        setSelectedRoom({
          ...room,
          room_name: newName.trim(),
          description: newDescription.trim(),
        });
      }
    } catch (error) {
      console.error("Edit Room Error:", error);
      window.alert("Failed to update room");
    }
  }

  // DELETE ROOM
  async function deleteRoom(room: Room) {
    const confirmed = window.confirm(
      `Delete "${room.room_name}" and all its messages?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch("/api/discussions/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          room_id: room.room_id,
          user_id: USER_ID,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        window.alert(result.message || "Failed to delete room");
        return;
      }

      if (selectedRoom?.room_id === room.room_id) {
        setSelectedRoom(null);
        setMessages([]);
      }

      window.alert("Room deleted successfully");

      await loadRooms();
    } catch (error) {
      console.error("Delete Room Error:", error);
      window.alert("Failed to delete room");
    }
  }

  function formatDate(value: string) {
    if (!value) return "";

    return new Date(value).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  const filteredRooms = rooms.filter((room) =>
    room.room_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell
      title="Discussion"
      subtitle="Discussion rooms and team conversations"
    >
      {!selectedRoom ? (
        <SectionCard title="Discussion Rooms">
          <View style={styles.container}>
            <TextInput
              style={styles.search}
              placeholder="Search discussion rooms..."
              value={search}
              onChangeText={setSearch}
            />

            <Pressable
              style={styles.refreshButton}
              onPress={() => {
                setLoading(true);
                loadRooms();
              }}
            >
              <Text style={styles.refreshText}>Refresh Rooms</Text>
            </Pressable>

            {loading ? (
              <ActivityIndicator size="large" />
            ) : filteredRooms.length === 0 ? (
              <Text style={styles.empty}>
                No discussion rooms found.
              </Text>
            ) : (
              filteredRooms.map((room) => (
                <View key={room.room_id} style={styles.roomCard}>
                  <Pressable
                    onPress={() => openRoom(room)}
                    style={styles.roomMain}
                  >
                    <Text style={styles.roomName}>
                      {room.room_name}
                    </Text>

                    <Text style={styles.description}>
                      {room.description || "No description"}
                    </Text>

                    <Text style={styles.project}>
                      Project: {room.project_name || "General Discussion"}
                    </Text>

                    <Text style={styles.meta}>
                      Created by: {room.creator_name}
                    </Text>

                    <Text style={styles.meta}>
                      {room.member_count} members • {room.message_count} messages
                    </Text>

                    <Text style={styles.lastMessage}>
                      {room.last_message || "No messages yet"}
                    </Text>
                  </Pressable>

                  {Number(room.created_by) === USER_ID && (
                    <View style={styles.actions}>
                      <Pressable
                        style={styles.editButton}
                        onPress={() => editRoom(room)}
                      >
                        <Text style={styles.actionText}>Edit</Text>
                      </Pressable>

                      <Pressable
                        style={styles.deleteButton}
                        onPress={() => deleteRoom(room)}
                      >
                        <Text style={styles.actionText}>Delete</Text>
                      </Pressable>
                    </View>
                  )}

                  <Pressable
                    style={styles.openButton}
                    onPress={() => openRoom(room)}
                  >
                    <Text style={styles.openText}>
                      Open Chat →
                    </Text>
                  </Pressable>
                </View>
              ))
            )}
          </View>
        </SectionCard>
      ) : (
        <SectionCard title={selectedRoom.room_name}>
          <View style={styles.chatContainer}>
            {/* CHAT HEADER */}
            <View style={styles.chatHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.chatRoomTitle}>
                  {selectedRoom.room_name}
                </Text>

                <Text style={styles.description}>
                  {selectedRoom.description || "Team discussion"}
                </Text>
              </View>

              <Pressable
                style={styles.backButton}
                onPress={() => {
                  setSelectedRoom(null);
                  setMessages([]);
                  loadRooms();
                }}
              >
                <Text style={styles.backText}>Back</Text>
              </Pressable>
            </View>

            {/* CHAT MESSAGES */}
            {chatLoading ? (
              <ActivityIndicator size="large" />
            ) : (
              <ScrollView
                style={styles.messagesArea}
                contentContainerStyle={{ paddingBottom: 15 }}
              >
                {messages.length === 0 ? (
                  <Text style={styles.empty}>
                    No messages yet. Start the conversation!
                  </Text>
                ) : (
                  messages.map((msg) => {
                    const mine = Number(msg.user_id) === USER_ID;

                    return (
                      <View
                        key={msg.message_id}
                        style={[
                          styles.messageRow,
                          mine && styles.myRow,
                        ]}
                      >
                        <View
                          style={[
                            styles.messageBubble,
                            mine && styles.myBubble,
                          ]}
                        >
                          <Text
                            style={[
                              styles.sender,
                              mine && styles.mySender,
                            ]}
                          >
                            {mine ? "You" : msg.sender_name}
                          </Text>

                          <Text
                            style={[
                              styles.messageText,
                              mine && styles.myMessageText,
                            ]}
                          >
                            {msg.message}
                          </Text>

                          <Text
                            style={[
                              styles.messageDate,
                              mine && styles.myDate,
                            ]}
                          >
                            {formatDate(msg.created_at)}
                          </Text>
                        </View>
                      </View>
                    );
                  })
                )}
              </ScrollView>
            )}

            {/* SEND MESSAGE */}
            <View style={styles.inputArea}>
              <TextInput
                style={styles.messageInput}
                placeholder="Type a message..."
                value={messageInput}
                onChangeText={setMessageInput}
                multiline
              />

              <Pressable
                style={[
                  styles.sendButton,
                  sending && styles.disabled,
                ]}
                onPress={sendMessage}
                disabled={sending}
              >
                <Text style={styles.sendText}>
                  {sending ? "Sending..." : "Send"}
                </Text>
              </Pressable>
            </View>

            {/* REFRESH */}
            <Pressable
              style={styles.refreshChat}
              onPress={() => loadMessages(selectedRoom.room_id)}
            >
              <Text style={styles.refreshText}>
                Refresh Messages
              </Text>
            </Pressable>
          </View>
        </SectionCard>
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 15,
  },
  search: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#FFFFFF",
  },
  refreshButton: {
    backgroundColor: "#E5E7EB",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  refreshText: {
    color: "#374151",
    fontWeight: "600",
  },
  empty: {
    textAlign: "center",
    color: "#6B7280",
    padding: 20,
  },
  roomCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    padding: 15,
    gap: 10,
    backgroundColor: "#FFFFFF",
  },
  roomMain: {
    gap: 6,
  },
  roomName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  description: {
    color: "#6B7280",
  },
  project: {
    color: "#2563EB",
    fontSize: 13,
  },
  meta: {
    fontSize: 12,
    color: "#6B7280",
  },
  lastMessage: {
    color: "#374151",
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  editButton: {
    backgroundColor: "#F59E0B",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },
  actionText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  openButton: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  openText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  chatContainer: {
    gap: 12,
  },
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 12,
  },
  chatRoomTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  backButton: {
    backgroundColor: "#E5E7EB",
    padding: 10,
    borderRadius: 8,
  },
  backText: {
    fontWeight: "bold",
    color: "#374151",
  },
  messagesArea: {
    maxHeight: 450,
    minHeight: 280,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 10,
  },
  messageRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 12,
  },
  myRow: {
    justifyContent: "flex-end",
  },
  messageBubble: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 14,
    maxWidth: "85%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  myBubble: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  sender: {
    fontWeight: "bold",
    fontSize: 12,
    color: "#2563EB",
    marginBottom: 5,
  },
  mySender: {
    color: "#DBEAFE",
  },
  messageText: {
    color: "#111827",
    fontSize: 15,
  },
  myMessageText: {
    color: "#FFFFFF",
  },
  messageDate: {
    color: "#9CA3AF",
    fontSize: 10,
    marginTop: 8,
  },
  myDate: {
    color: "#DBEAFE",
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#FFFFFF",
    minHeight: 45,
    maxHeight: 120,
  },
  sendButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  sendText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  disabled: {
    opacity: 0.5,
  },
  refreshChat: {
    backgroundColor: "#E5E7EB",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
});
