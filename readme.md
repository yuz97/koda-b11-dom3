# CHEESBOARD DOM JS

menerapkan `document.setAttribute` utk membuat attribute class atau ID dan penggunaan `classList.add()` untuk class.
penerapan `append` dan `appendChild`

1. append()

- digunakan untuk menambahkan satu atau beberapa node (elemen) atau string setelah anak terakhir dari suatu elemen.
- menerima objek node dan string
- tidak memiliki nilai kembalian
- Memungkinkan untuk menambahkan beberapa item

```javascript
tr.append(td);
```

2. appendChild()

- hanya menerima objek node.
- mengembalikan objek node yang ditambahkan.
- hanya memungkinkan satu item.

```javascript
table.appendChild(tr);
```

`append` berarti element ditambahkan setelahnya, sedangkan
`prepend` sebelum element

```javascript
document.body.prepend(table);
```

![cheesboard](cheese.jpg)
