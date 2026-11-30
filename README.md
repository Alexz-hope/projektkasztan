# Projekt Gra wyżej niżej
 
Wymagania projektu : 

Ekran startowy i imię gracza: 

Pole tekstowe na wpisanie imienia gracza z prostą walidacją  

Przycisk „Rozpocznij grę”, który ukrywa formularz i pokazuje planszę gry oraz aktualne statystyki. 

 

Talia kart i losowanie (Logika bazowa): 

 Talia 52 kart (losowanie pierwszej karty z stosu i wyświetlanie jej) 

Wyświetlanie karty za pomocą zdjęć   

Wyświetlanie Stosu za pomocą zdjęć odwróconych kart z którego można odgadywać karty 

Każdy poziom będzie miał inny Select dedykowany do danego poziomu, żeby użytkownik mógł wybrać swoje trafienie  

 

Struktura 4 poziomów gry (mechanika gry): 

Poziom 1: Czerwone czy Czarne – użytkownik zgaduje kolor pierwszej ze stosu karty (czerwony/czarny). 

Poziom 2: Wyżej czy Niżej – użytkownik zgaduje, czy wartość kolejnej karty będzie wyższa czy niższa od poprzedniej karty. 

Poziom 3: W środku czy na zewnątrz – użytkownik ma na ekranie dwie karty i zgaduje, czy trzecia karta będzie wartościowo(cyfra) między wartosciami  kart, czy na zewnątrz wartości kart na stole. 

Poziom 4: Jaki kolor (znaczek) – użytkownik zgaduje dokładny symbol (kier, karo, trefl, pik)  nastepnej i ostatniej kart kart na stole tutaj nie mają wpływu 

 

Obsługa błędów i resetowania poziomu: 

Błędny wybór użytkownika na dowolnym poziomie oznacza przegrany poziom ( powrót do etapu  1)
i tekst ze przegrałeś  

Prawidłowe ukończenie poziomu przełącza użytkownika do następnego poziomu, aż do wygranej całej gry.

gdy gracz wygrał gre , można zacząc kolejną gre naciskając znowu talie kart

 

Tablica Statystk : 
Nazwa gracza podana wczesniej 
punkty nalicza + 100 za dobry wybór (estetycznie)
Licznik wygranych rund i przegranych rund oraz aktualnego poziomu  
wyswetlenie Szans procentowych na przejscie do nastepnego poziomu i ogulnie ile miałes szans zeby byc na danym poziomie na którym jesteś
 
 tabela wartości kart takich jak
 J ,Q ,K ,A

Minimalna liczba commitów: 9 (start projektu + 8 wymagań) 