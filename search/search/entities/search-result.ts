export class SearchResult {
  constructor(
    /**
     * The ID of the search result.
     */
    public id: string,
    /**
     * The title of the search result.
     */
    public title?: string,
    /**
     * The description of the search result.
     */
    public description?: string,
  ) {}

  static from(props: { id: string, title?: string, description?: string }) {
    return new SearchResult(props.id, props.title, props.description);
  }

  toObject() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
    };
  }
}