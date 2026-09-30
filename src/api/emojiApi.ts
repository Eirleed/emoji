import axios from 'axios';

export interface IEmojiItem {
    id: number;
    emoji: string;
    title: string;
    keywords: string;
}

const API_URL = 'http://localhost:3000/api/emojis';

export async function getEmojis(query: string = ''): Promise<IEmojiItem[]> {
    try {
        const response = await axios.get<IEmojiItem[]>(API_URL, {
            params: query ? { q: query } : {}
        });
        return response.data;
    } catch (error) {
        console.error('Ошибка запроса эмодзи:', error);
        throw new Error('Не удалось загрузить данные. Проверьте, запущен ли сервер (start.bat).');
    }
}