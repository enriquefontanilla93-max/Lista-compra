--
-- PostgreSQL database dump
--

\restrict spDgGuiAdlltAkR2NLOrtu10agDtD27fuVxmO4ZuJB8yYmy6WJ7mQwxHLoZaS4n

-- Dumped from database version 18.4 (Debian 18.4-1.pgdg13+1)
-- Dumped by pg_dump version 18.4 (Debian 18.4-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: listas; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.listas (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL
);


ALTER TABLE public.listas OWNER TO admin;

--
-- Name: listas_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

ALTER TABLE public.listas ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.listas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: productos; Type: TABLE; Schema: public; Owner: admin
--

CREATE TABLE public.productos (
    id integer NOT NULL,
    nombre character varying(100) NOT NULL,
    cantidad integer NOT NULL,
    comprado boolean DEFAULT false NOT NULL,
    lista_id integer NOT NULL
);


ALTER TABLE public.productos OWNER TO admin;

--
-- Name: productos_id_seq; Type: SEQUENCE; Schema: public; Owner: admin
--

ALTER TABLE public.productos ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.productos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: listas; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.listas (id, nombre) FROM stdin;
1	Compra semanal
2	Compra para vaciones
3	Barbacoa
\.


--
-- Data for Name: productos; Type: TABLE DATA; Schema: public; Owner: admin
--

COPY public.productos (id, nombre, cantidad, comprado, lista_id) FROM stdin;
1	Leche	2	f	1
3	Agua	6	f	2
4	Protector solar	2	f	2
5	Carne	2	f	3
6	Carb├│n	1	f	3
9	Huevos	12	f	2
10	Huevos	12	f	2
11	Huevos	12	f	2
12	Huevos	3	f	2
\.


--
-- Name: listas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.listas_id_seq', 3, true);


--
-- Name: productos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: admin
--

SELECT pg_catalog.setval('public.productos_id_seq', 12, true);


--
-- Name: listas listas_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.listas
    ADD CONSTRAINT listas_pkey PRIMARY KEY (id);


--
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id);


--
-- Name: productos productos_lista_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: admin
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_lista_id_fkey FOREIGN KEY (lista_id) REFERENCES public.listas(id);


--
-- PostgreSQL database dump complete
--

\unrestrict spDgGuiAdlltAkR2NLOrtu10agDtD27fuVxmO4ZuJB8yYmy6WJ7mQwxHLoZaS4n

