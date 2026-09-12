$offsets = 0, 5000, 10000, 15000, 20000, 25000, 30000, 35000, 40000, 45000, 50000, 55000, 60000, 62500, 65000, 67500

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

foreach ($offset in $offsets) {
  $query = @"
SELECT DISTINCT ?game ?gameLabel ?platformLabel ?official ?pubDate WHERE {
  ?game wdt:P31/wdt:P279* wd:Q7889.
  OPTIONAL { ?game wdt:P400 ?platform. }
  OPTIONAL { ?game wdt:P856 ?official. }
  OPTIONAL { ?game wdt:P577 ?pubDate. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT 5000
OFFSET $offset
"@
  $encoded = [uri]::EscapeDataString($query)
  $uri = "https://query.wikidata.org/sparql?query=$encoded&format=json"
  $out = "wikidata-games-$offset.json"
  $downloaded = $false
  for ($attempt = 1; $attempt -le 3 -and -not $downloaded; $attempt += 1) {
    try {
      Invoke-WebRequest -Uri $uri -Headers @{ 'User-Agent' = 'GameTrendIntelPrototype/1.0 (educational prototype)' } -UseBasicParsing -TimeoutSec 120 -OutFile $out -ErrorAction Stop
      Write-Output "Downloaded $out"
      $downloaded = $true
    } catch {
      Write-Warning "Attempt $attempt failed for $out`: $($_.Exception.Message)"
      if ($attempt -lt 3) { Start-Sleep -Seconds (4 * $attempt) }
    }
  }
  if (-not $downloaded) {
    throw "Failed to download $out after 3 attempts."
  }
  Start-Sleep -Seconds 2
}
