from data.elements import ELEMENTS


def get_all_elements():
    return ELEMENTS


def get_element_by_number(n: int):
    for el in ELEMENTS:
        if el["atomic_number"] == n:
            return el
    return None


def get_element_by_symbol(symbol: str):
    symbol = symbol.strip().capitalize()
    # Handle two-letter symbols
    if len(symbol) == 2:
        symbol = symbol[0].upper() + symbol[1].lower()
    for el in ELEMENTS:
        if el["symbol"] == symbol:
            return el
    return None


def get_elements_by_category(category: str):
    category = category.lower().replace("-", " ").replace("_", " ")
    return [el for el in ELEMENTS if el["category"].lower() == category]


def get_elements_by_block(block: str):
    block = block.lower().strip()
    return [el for el in ELEMENTS if el["block"] == block]


def search_elements(query: str):
    query = query.lower().strip()
    results = []
    for el in ELEMENTS:
        if (query in el["name"].lower() or
            query in el["symbol"].lower() or
            query == str(el["atomic_number"])):
            results.append(el)
    return results
