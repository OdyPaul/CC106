import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = 'registrar_mobile_queue_history';

export const getLocalQueues = async () => {
  const raw = await AsyncStorage.getItem(HISTORY_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveLocalQueues = async (queues) => {
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(queues));
};

export const mergeQueues = (localQueues, remoteQueues) => {
  const map = new Map();

  [...remoteQueues, ...localQueues].forEach((queue) => {
    const key = queue._id || queue.queueNumber;
    if (key) {
      map.set(key, { ...map.get(key), ...queue });
    }
  });

  return Array.from(map.values()).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
};

export const upsertLocalQueue = async (queue) => {
  const queues = await getLocalQueues();
  const merged = mergeQueues([queue], queues);
  await saveLocalQueues(merged);
  return merged;
};

