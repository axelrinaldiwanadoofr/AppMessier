<?php
    include "Connexion.php" ;

    try 
    {
        if(!empty($_POST['sql']) && !empty( $_POST["dbName"]) )
        {
            $sql = $_POST['sql'] ;
            $dbName = $_POST["dbName"] ;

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

