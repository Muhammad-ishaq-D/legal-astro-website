# Create directories if they don't exist
$locales = @("de", "fr", "it", "pt")
foreach ($locale in $locales) {
    New-Item -ItemType Directory -Force -Path "publichttps://siteimages.b-cdn.net/ai/images/$locale/brands"
}

# German brands
$de_brands = @{
    "1.webp" = "kanzlei-richter.webp"
    "2.webp" = "bauer-schmidt.webp"
    "3.webp" = "voss-legal.webp"
    "4.webp" = "fischer-kollegen.webp"
    "5.webp" = "adler-recht.webp"
    "6.webp" = "steinbach-partnerschaft.webp"
}

# French brands
$fr_brands = @{
    "1.webp" = "lefebvre-associes.webp"
    "2.webp" = "cabinet-dubois.webp"
    "3.webp" = "moreau-avocats.webp"
    "4.webp" = "clarte-juridique.webp"
    "5.webp" = "riviere-fils.webp"
    "6.webp" = "bernard-conseil.webp"
}

# Italian brands
$it_brands = @{
    "1.webp" = "studio-legale-rossi.webp"
    "2.webp" = "giordano-e-figli.webp"
    "3.webp" = "avvocati-ferrari.webp"
    "4.webp" = "colombo-associati.webp"
    "5.webp" = "lex-romana.webp"
    "6.webp" = "studio-legale-bianchi.webp"
}

# Portuguese brands
$pt_brands = @{
    "1.webp" = "silva-santos-associados.webp"
    "2.webp" = "ferreira-lima-advogados.webp"
    "3.webp" = "costa-e-filhos.webp"
    "4.webp" = "ordem-legal.webp"
    "5.webp" = "advocacia-ribeiro.webp"
    "6.webp" = "almeida-correia.webp"
}

# Function to copy and rename files
function Copy-RenameFiles($sourceDir, $targetDir, $mapping) {
    foreach ($source in $mapping.Keys) {
        $target = $mapping[$source]
        Copy-Item "$sourceDir/$source" -Destination "$targetDir/$target" -Force
    }
}

# Copy and rename files for each locale
Copy-RenameFiles "publichttps://siteimages.b-cdn.net/ai/images/en/brands" "publichttps://siteimages.b-cdn.net/ai/images/de/brands" $de_brands
Copy-RenameFiles "publichttps://siteimages.b-cdn.net/ai/images/en/brands" "publichttps://siteimages.b-cdn.net/ai/images/fr/brands" $fr_brands
Copy-RenameFiles "publichttps://siteimages.b-cdn.net/ai/images/en/brands" "publichttps://siteimages.b-cdn.net/ai/images/it/brands" $it_brands
Copy-RenameFiles "publichttps://siteimages.b-cdn.net/ai/images/en/brands" "publichttps://siteimages.b-cdn.net/ai/images/pt/brands" $pt_brands 