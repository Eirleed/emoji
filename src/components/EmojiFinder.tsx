import { useState, useEffect } from 'react';
import { getEmojis, type IEmojiItem } from '../api/emojiApi';

export default function EmojiFinder() {
    const [emojis, setEmojis] = useState<IEmojiItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchData();
        }, 300);
        return () => clearTimeout(timeout);
    }, [searchTerm]);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getEmojis(searchTerm);
            setEmojis(data);
        } catch (err) {
            setError('Не удалось загрузить данные. Проверьте, запущен ли сервер (start.bat).');
            setEmojis([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <h1>Поиск эмодзи</h1>

            <div style={{ marginBottom: '30px' }}>
                <input
                    type="text"
                    placeholder="Введите название или ключевое слово..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        padding: '10px',
                        width: '100%',
                        boxSizing: 'border-box',
                        fontSize: '16px'
                    }}
                />
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        style={{ marginTop: '10px', cursor: 'pointer' }}
                    >
                        Очистить поиск
                    </button>
                )}
            </div>

            {loading && (
                <div style={{ padding: '20px', textAlign: 'center' }}>
                    Загрузка эмодзи...
                </div>
            )}

            {error && (
                <div style={{
                    padding: '20px',
                    color: 'red',
                    fontWeight: 'bold',
                    textAlign: 'center'
                }}>
                    {error}
                </div>
            )}

            {!loading && !error && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                    gap: '15px'
                }}>
                    {emojis.length === 0 ? (
                        <p>Эмодзи не найдены</p>
                    ) : (
                        emojis.map((emoji) => (
                            <div
                                key={emoji.id}
                                style={{
                                    border: '1px solid #ddd',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    textAlign: 'center',
                                    backgroundColor: '#f9f9f9',
                                    transition: 'transform 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            >
                                <div style={{ fontSize: '40px', lineHeight: '1' }}>
                                    {emoji.emoji}
                                </div>
                                <h3 style={{ margin: '10px 0 5px', fontSize: '14px' }}>
                                    {emoji.title}
                                </h3>
                                <small style={{ color: '#666', display: 'block', fontSize: '12px' }}>
                                    {emoji.keywords}
                                </small>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}