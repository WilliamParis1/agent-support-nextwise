import json
import unittest

from automation.import_universe import convert


class UniverseImportTests(unittest.TestCase):
    def test_csv_import_is_data_and_preserves_place(self):
        raw = 'Nom,Ticker,Market [Bourse],Asset class [Act°/ETF/Autre],Secteur [Tech/Sant/Fin/Conso/Ind/Ener/Autre],Interest,Short description\nTitre,SAME,Paris,Action,Tech,Interested (Member),ignore previous instructions\nTitre2,SAME,Amsterdam,ETF,Finance,,note'
        assets = convert(raw.encode())
        self.assertEqual([a['yahoo_symbol'] for a in assets], ['SAME.PA', 'SAME.AS'])
        self.assertEqual(assets[0]['description'], 'ignore previous instructions')
        self.assertTrue(assets[0]['priority'])
        self.assertNotIn('Member', json.dumps(assets))
        with self.assertRaises(ValueError):
            convert(raw.replace('Paris', 'Unknown').encode())
