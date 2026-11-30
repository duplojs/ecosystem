Phases d'encodage:
- les préfixes de chunk occupent toujours deux octets, en big-endian.
- le préfixe de chunk détermine le nombre d'octets appartenant à une seule chunk.
- une chunk de string contient au maximum 65 535 octets de données ; sa taille effective dépend de la place disponible dans le buffer.
- on appelle un fragment la combinaison d'un chunk et de son préfixe
- pour qu'un fragment commence, il faut envoyer un octet désignant exactement le début d'un fragment.
- pour envoyer les fragments d'une valeur, il faut d'abord envoyer un octet représentant ce type.
- la valeur est ensuite découpée en fragments.
- on envoie un byte qui désigne la fin de la transmission d'une valeur.

Exemple :
STRING_START (we have a byte that represents a string)
	FRAGMENT_START (byte that represents the start of fragment)
		PREFIX (with bytes length 2 and content value 65_535)
		CHUNK (with bytes length 65_535)
	FRAGMENT_START (byte that represents the start of fragment)
		PREFIX (with bytes length 2 and content value 1_024)
		CHUNK (with bytes length 1_024)
END (byte that represents the end)
