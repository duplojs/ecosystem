export interface Book {
	id: string;
	title: string;
}

export interface BookRepository {
	findById(id: string): Promise<Book | undefined>;
}
