<?php
    include "Connexion.php" ;

    try 
    {
        if(!empty($_GET['sql']) && !empty( $_GET["dbName"]) )
        {
            $sql = $_GET['sql'] ;
            $dbName = $_GET["dbName"] ;

            //On crée une requête SQL préparée
            $commande = Connexion::getInstance( $dbName )->prepare($sql);
            
            //On exécute la commande
            $commande->execute();
            
            //On charge le résultat dans un curseur
            $curseur = $commande->fetchAll();

            echo json_encode( $curseur ) ;
        }
    }            
    catch (PDOException $e) {
        print "Erreur !: " . $e->getMessage() . "<br/>";
        die();
    }

?>

