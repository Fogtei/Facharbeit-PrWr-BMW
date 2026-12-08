public record Meilenstein
{
    public int Id { get; set; }
    public int Jahr { get; set; }
    public string Titel { get; set; } = string.Empty;
    public string Beschreibung { get; set; } = string.Empty;
    public string Kategorie { get; set; } = string.Empty;
    public string? BildUrl { get; set; }
    public string? Modell3dUrl { get; set; }
}